import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import {
  AppSettings,
  ConfirmationRecord,
  DoseLog,
  DueDoseItem,
  Medicine,
  ScreenId,
  ScreenStateMode,
  SnoozedDose,
} from '../types';
import {
  buildDemoLogs,
  buildInitialLogs,
  DEMO_MEDICINES,
  getDateKey,
  INITIAL_MEDICINES,
  INITIAL_SETTINGS,
} from '../data/seedData';
import { TRANSLATIONS, TranslationStrings } from '../i18n/translations';

const STORAGE_KEYS = {
  MEDICINES: '@pillsight/medicines_v3',
  LOGS: '@pillsight/logs_v3',
  SETTINGS: '@pillsight/settings_v3',
};

interface NavigationParams {
  medicineId?: string;
  slotId?: string;
  editMedicineId?: string;
}

interface AppContextValue {
  isHydrated: boolean;
  currentScreen: ScreenId;
  historyStack: ScreenId[];
  navigate: (screen: ScreenId, params?: NavigationParams) => void;
  goBack: () => void;
  goHome: () => void;

  selectedMedicineId: string | null;
  selectedSlotId: string | null;
  editingMedicineId: string | null;
  lastConfirmation: ConfirmationRecord | null;

  medicines: Medicine[];
  logs: DoseLog[];
  snoozedDoses: SnoozedDose[];
  settings: AppSettings;
  t: TranslationStrings;

  todaysDoses: DueDoseItem[];
  primaryDueDose: DueDoseItem | null;
  lowStockMedicines: Medicine[];

  screenStateMode: ScreenStateMode;
  setScreenStateMode: (mode: ScreenStateMode) => void;

  isSpeaking: boolean;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
  screenSpeechText: string;
  setScreenSpeechText: (text: string) => void;

  takeDose: (medicineId: string, slotId: string) => Promise<boolean>;
  snoozeDose: (medicineId: string, slotId: string) => void;
  undoDoseToday: (medicineId: string, slotId: string) => void;
  addMedicine: (med: Omit<Medicine, 'id'>) => Medicine;
  updateMedicine: (med: Medicine) => void;
  deleteMedicine: (id: string) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetDemoData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('S01');
  const [historyStack, setHistoryStack] = useState<ScreenId[]>([]);

  const [selectedMedicineId, setSelectedMedicineId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [editingMedicineId, setEditingMedicineId] = useState<string | null>(null);
  const [lastConfirmation, setLastConfirmation] = useState<ConfirmationRecord | null>(null);

  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [logs, setLogs] = useState<DoseLog[]>(buildInitialLogs);
  const [snoozedDoses, setSnoozedDoses] = useState<SnoozedDose[]>([]);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [screenStateMode, setScreenStateMode] = useState<ScreenStateMode>('ideal');

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [screenSpeechText, setScreenSpeechText] = useState('');

  // Load persisted data
  useEffect(() => {
    (async () => {
      try {
        const [medsRaw, logsRaw, settingsRaw] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.MEDICINES),
          AsyncStorage.getItem(STORAGE_KEYS.LOGS),
          AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
        ]);
        if (medsRaw) setMedicines(JSON.parse(medsRaw));
        if (logsRaw) setLogs(JSON.parse(logsRaw));
        if (settingsRaw) setSettings({ ...INITIAL_SETTINGS, ...JSON.parse(settingsRaw) });
      } catch {
        // Fallback to initial seed data
      } finally {
        setIsHydrated(true);
      }
    })();
  }, []);

  // Persist changes
  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.MEDICINES, JSON.stringify(medicines)).catch(() => {});
  }, [medicines, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs)).catch(() => {});
  }, [logs, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings)).catch(() => {});
  }, [settings, isHydrated]);

  const stopSpeaking = useCallback(() => {
    try {
      Speech.stop();
    } catch {
      // ignore
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (!text) return;
      try {
        Speech.stop();
        setIsSpeaking(true);
        const speechLang = settings.language === 'en' ? 'en-US' : 'ur-PK';
        Speech.speak(text, {
          language: speechLang,
          rate: 0.88, // Slightly slower for elderly comprehension
          onDone: () => setIsSpeaking(false),
          onStopped: () => setIsSpeaking(false),
          onError: () => setIsSpeaking(false),
        });
      } catch {
        setIsSpeaking(false);
      }
    },
    [settings.language]
  );

  const navigate = useCallback(
    (screen: ScreenId, params?: NavigationParams) => {
      stopSpeaking();
      if (params?.medicineId !== undefined) setSelectedMedicineId(params.medicineId);
      if (params?.slotId !== undefined) setSelectedSlotId(params.slotId);
      if (params?.editMedicineId !== undefined) {
        setEditingMedicineId(params.editMedicineId);
      } else if (screen === 'S09' && params?.editMedicineId === undefined) {
        setEditingMedicineId(null);
      }

      setHistoryStack((prev) => {
        if (currentScreen === 'S01' || currentScreen === 'S02') return prev;
        return [...prev, currentScreen];
      });
      setCurrentScreen(screen);
    },
    [currentScreen, stopSpeaking]
  );

  const goBack = useCallback(() => {
    stopSpeaking();
    setHistoryStack((prev) => {
      if (prev.length === 0) {
        setCurrentScreen('S04');
        return [];
      }
      const next = [...prev];
      const last = next.pop()!;
      setCurrentScreen(last);
      return next;
    });
  }, [stopSpeaking]);

  const goHome = useCallback(() => {
    stopSpeaking();
    setHistoryStack([]);
    setCurrentScreen('S04');
  }, [stopSpeaking]);

  const t = useMemo(() => TRANSLATIONS[settings.language], [settings.language]);

  const todayKey = getDateKey(0);

  const todaysDoses: DueDoseItem[] = useMemo(() => {
    const items: DueDoseItem[] = [];
    for (const med of medicines) {
      for (const slot of med.slots) {
        const log = logs.find(
          (l) => l.dateKey === todayKey && l.medicineId === med.id && l.slotId === slot.id
        );
        const snooze = snoozedDoses.find(
          (s) => s.medicineId === med.id && s.slotId === slot.id && s.snoozedUntil > Date.now()
        );
        items.push({
          medicine: med,
          slot,
          isTakenToday: Boolean(log),
          takenAtTime: log?.takenAtTime,
          snoozedUntil: snooze?.snoozedUntil,
        });
      }
    }
    return items.sort((a, b) => a.slot.timeLabel.localeCompare(b.slot.timeLabel));
  }, [medicines, logs, snoozedDoses, todayKey]);

  const primaryDueDose: DueDoseItem | null = useMemo(() => {
    const pending = todaysDoses.filter((d) => !d.isTakenToday);
    if (pending.length === 0) return null;
    const notSnoozed = pending.find((d) => !d.snoozedUntil);
    return notSnoozed ?? pending[0];
  }, [todaysDoses]);

  const lowStockMedicines = useMemo(
    () => medicines.filter((m) => m.remainingPills <= m.lowStockThreshold),
    [medicines]
  );

  const takeDose = useCallback(
    async (medicineId: string, slotId: string): Promise<boolean> => {
      if (screenStateMode === 'error') {
        return false;
      }

      const med = medicines.find((m) => m.id === medicineId);
      const slot = med?.slots.find((s) => s.id === slotId);
      if (!med || !slot) return false;

      // NFR-05: Duplicate dose prevention
      const alreadyLogged = logs.some(
        (l) => l.dateKey === todayKey && l.medicineId === medicineId && l.slotId === slotId
      );
      if (alreadyLogged) return true;

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;

      const newLog: DoseLog = {
        id: `log-${Date.now()}`,
        dateKey: todayKey,
        medicineId,
        slotId,
        timeOfDay: slot.timeOfDay,
        scheduledTime: slot.timeLabel,
        takenAtTime: timeStr,
        takenTimestamp: now.getTime(),
      };

      setLogs((prev) => [newLog, ...prev]);
      setSnoozedDoses((prev) =>
        prev.filter((s) => !(s.medicineId === medicineId && s.slotId === slotId))
      );
      setMedicines((prev) =>
        prev.map((m) =>
          m.id === medicineId
            ? {
                ...m,
                remainingPills: Math.max(0, m.remainingPills - slot.pillCount),
                lastTakenLabel: timeStr,
              }
            : m
        )
      );

      // Find next pending dose for S-06 Confirmation screen
      const remaining = todaysDoses.filter(
        (d) =>
          !d.isTakenToday &&
          !(d.medicine.id === medicineId && d.slot.id === slotId)
      );
      const nextDose = remaining[0];

      setLastConfirmation({
        medicineName: med.name,
        urduName: med.urduName,
        takenAtTime: timeStr,
        nextMedicineName: nextDose
          ? settings.language === 'ur'
            ? nextDose.medicine.urduName
            : nextDose.medicine.name
          : undefined,
        nextTimeLabel: nextDose?.slot.timeLabel,
      });

      return true;
    },
    [logs, medicines, screenStateMode, settings.language, todayKey, todaysDoses]
  );

  const snoozeDose = useCallback((medicineId: string, slotId: string) => {
    const thirtyMinutesLater = Date.now() + 30 * 60 * 1000;
    setSnoozedDoses((prev) => [
      ...prev.filter((s) => !(s.medicineId === medicineId && s.slotId === slotId)),
      { medicineId, slotId, snoozedUntil: thirtyMinutesLater },
    ]);
  }, []);

  const undoDoseToday = useCallback(
    (medicineId: string, slotId: string) => {
      const existing = logs.find(
        (l) => l.dateKey === todayKey && l.medicineId === medicineId && l.slotId === slotId
      );
      if (!existing) return;

      const med = medicines.find((m) => m.id === medicineId);
      const slot = med?.slots.find((s) => s.id === slotId);

      setLogs((prev) => prev.filter((l) => l.id !== existing.id));
      if (slot) {
        setMedicines((prev) =>
          prev.map((m) =>
            m.id === medicineId
              ? { ...m, remainingPills: m.remainingPills + slot.pillCount }
              : m
          )
        );
      }
    },
    [logs, medicines, todayKey]
  );

  const addMedicine = useCallback((med: Omit<Medicine, 'id'>): Medicine => {
    const created: Medicine = { ...med, id: `med-${Date.now()}` };
    setMedicines((prev) => [...prev, created]);
    return created;
  }, []);

  const updateMedicine = useCallback((med: Medicine) => {
    setMedicines((prev) => prev.map((m) => (m.id === med.id ? med : m)));
  }, []);

  const deleteMedicine = useCallback((id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    setLogs((prev) => prev.filter((l) => l.medicineId !== id));
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetDemoData = useCallback(async () => {
    const freshLogs = buildDemoLogs();
    setMedicines(DEMO_MEDICINES);
    setLogs(freshLogs);
    setSnoozedDoses([]);
    setSettings({ ...INITIAL_SETTINGS, walkthroughCompleted: true, setupCompleted: true });
    setScreenStateMode('ideal');
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.MEDICINES,
      STORAGE_KEYS.LOGS,
      STORAGE_KEYS.SETTINGS,
    ]);
  }, []);

  const value: AppContextValue = {
    isHydrated,
    currentScreen,
    historyStack,
    navigate,
    goBack,
    goHome,
    selectedMedicineId,
    selectedSlotId,
    editingMedicineId,
    lastConfirmation,
    medicines,
    logs,
    snoozedDoses,
    settings,
    t,
    todaysDoses,
    primaryDueDose,
    lowStockMedicines,
    screenStateMode,
    setScreenStateMode,
    isSpeaking,
    speakText,
    stopSpeaking,
    screenSpeechText,
    setScreenSpeechText,
    takeDose,
    snoozeDose,
    undoDoseToday,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    updateSettings,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
