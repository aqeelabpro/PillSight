import { AppSettings, DoseLog, Medicine } from '../types';

export function getDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatReadableDate(dateKey: string): string {
  const today = getDateKey(0);
  const yesterday = getDateKey(-1);
  if (dateKey === today) return 'TODAY';
  if (dateKey === yesterday) return 'YESTERDAY';
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const monthIdx = Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
  return `${parseInt(parts[2], 10)} ${monthNames[monthIdx]}`;
}

export const INITIAL_MEDICINES: Medicine[] = [];

export const DEMO_MEDICINES: Medicine[] = [
  {
    id: 'med-panadol',
    name: 'Panadol 500mg',
    urduName: 'پیناڈول 500mg',
    stripPreset: 'panadol_silver_white',
    slots: [
      { id: 'slot-panadol-m', timeOfDay: 'morning', timeLabel: '08:00', pillCount: 2 },
    ],
    remainingPills: 4, // Triggers Running Low (only 2 days left!)
    lowStockThreshold: 6,
    lastTakenLabel: '08:05',
  },
  {
    id: 'med-glucophage',
    name: 'Glucophage 500',
    urduName: 'گلوکوفیج 500',
    stripPreset: 'glucophage_blue_oval',
    slots: [
      { id: 'slot-gluco-a', timeOfDay: 'afternoon', timeLabel: '14:00', pillCount: 1 },
    ],
    remainingPills: 18,
    lowStockThreshold: 5,
    lastTakenLabel: '14:10',
  },
  {
    id: 'med-tenormin',
    name: 'Tenormin 50',
    urduName: 'ٹینورمن 50',
    stripPreset: 'tenormin_amber_round',
    slots: [
      { id: 'slot-tenor-n', timeOfDay: 'night', timeLabel: '21:00', pillCount: 1 },
    ],
    remainingPills: 14,
    lowStockThreshold: 5,
    lastTakenLabel: '21:00',
  },
  {
    id: 'med-calcium',
    name: 'Calcium D3',
    urduName: 'کیلشیم ڈی 3',
    stripPreset: 'calcium_green_capsule',
    slots: [
      { id: 'slot-calc-m', timeOfDay: 'morning', timeLabel: '09:00', pillCount: 1 },
    ],
    remainingPills: 22,
    lowStockThreshold: 5,
    lastTakenLabel: '09:05',
  },
];

export function buildInitialLogs(): DoseLog[] {
  return [];
}

export function buildDemoLogs(): DoseLog[] {
  const d1 = getDateKey(-1);
  const d2 = getDateKey(-2);
  const d3 = getDateKey(-3);
  const d4 = getDateKey(-4);

  return [
    // Yesterday: all 3 core slots taken (3/3)
    {
      id: 'log-y1',
      dateKey: d1,
      medicineId: 'med-panadol',
      slotId: 'slot-panadol-m',
      timeOfDay: 'morning',
      scheduledTime: '08:00',
      takenAtTime: '08:05',
      takenTimestamp: Date.now() - 86400000,
    },
    {
      id: 'log-y2',
      dateKey: d1,
      medicineId: 'med-glucophage',
      slotId: 'slot-gluco-a',
      timeOfDay: 'afternoon',
      scheduledTime: '14:00',
      takenAtTime: '14:10',
      takenTimestamp: Date.now() - 86400000 + 21600000,
    },
    {
      id: 'log-y3',
      dateKey: d1,
      medicineId: 'med-tenormin',
      slotId: 'slot-tenor-n',
      timeOfDay: 'night',
      scheduledTime: '21:00',
      takenAtTime: '21:02',
      takenTimestamp: Date.now() - 86400000 + 46800000,
    },
    // 2 days ago: 2/3 taken
    {
      id: 'log-d2-1',
      dateKey: d2,
      medicineId: 'med-panadol',
      slotId: 'slot-panadol-m',
      timeOfDay: 'morning',
      scheduledTime: '08:00',
      takenAtTime: '08:12',
      takenTimestamp: Date.now() - 2 * 86400000,
    },
    {
      id: 'log-d2-2',
      dateKey: d2,
      medicineId: 'med-tenormin',
      slotId: 'slot-tenor-n',
      timeOfDay: 'night',
      scheduledTime: '21:00',
      takenAtTime: '21:15',
      takenTimestamp: Date.now() - 2 * 86400000 + 46800000,
    },
    // 3 days ago: 3/3 taken
    {
      id: 'log-d3-1',
      dateKey: d3,
      medicineId: 'med-panadol',
      slotId: 'slot-panadol-m',
      timeOfDay: 'morning',
      scheduledTime: '08:00',
      takenAtTime: '08:00',
      takenTimestamp: Date.now() - 3 * 86400000,
    },
    {
      id: 'log-d3-2',
      dateKey: d3,
      medicineId: 'med-glucophage',
      slotId: 'slot-gluco-a',
      timeOfDay: 'afternoon',
      scheduledTime: '14:00',
      takenAtTime: '14:05',
      takenTimestamp: Date.now() - 3 * 86400000 + 21600000,
    },
    {
      id: 'log-d3-3',
      dateKey: d3,
      medicineId: 'med-tenormin',
      slotId: 'slot-tenor-n',
      timeOfDay: 'night',
      scheduledTime: '21:00',
      takenAtTime: '21:00',
      takenTimestamp: Date.now() - 3 * 86400000 + 46800000,
    },
    // 4 days ago: 3/3 taken
    {
      id: 'log-d4-1',
      dateKey: d4,
      medicineId: 'med-panadol',
      slotId: 'slot-panadol-m',
      timeOfDay: 'morning',
      scheduledTime: '08:00',
      takenAtTime: '08:08',
      takenTimestamp: Date.now() - 4 * 86400000,
    },
    {
      id: 'log-d4-2',
      dateKey: d4,
      medicineId: 'med-glucophage',
      slotId: 'slot-gluco-a',
      timeOfDay: 'afternoon',
      scheduledTime: '14:00',
      takenAtTime: '14:00',
      takenTimestamp: Date.now() - 4 * 86400000 + 21600000,
    },
    {
      id: 'log-d4-3',
      dateKey: d4,
      medicineId: 'med-tenormin',
      slotId: 'slot-tenor-n',
      timeOfDay: 'night',
      scheduledTime: '21:00',
      takenAtTime: '21:05',
      takenTimestamp: Date.now() - 4 * 86400000 + 46800000,
    },
  ];
}

export const INITIAL_SETTINGS: AppSettings = {
  language: 'ur', // Nastaliq Urdu default as requested
  textScale: 'medium',
  autoSpeak: false, // P3 Table 7: Suniye reads aloud in Urdu only when tapped (unless enabled)
  pinEnabled: false,
  pinCode: '1234',
  autoAlertFamily: true,
  walkthroughCompleted: false,
  setupCompleted: false, // Start ready with sample medicines; user can also launch Assisted Setup
  familyContact: {
    name: 'بلال (بیٹا)',
    relationOrStore: 'Bilal (Beta)',
    phone: '0300 123 4567',
  },
  pharmacistContact: {
    name: 'بلال میڈیکل اسٹور',
    relationOrStore: 'Bilal Medical Store',
    phone: '041 254 8390',
  },
};
