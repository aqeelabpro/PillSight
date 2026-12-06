export type ScreenId =
  | 'S00'
  | 'S01'
  | 'S02'
  | 'S03'
  | 'S04'
  | 'S05'
  | 'S06'
  | 'S07'
  | 'S08'
  | 'S09'
  | 'S10'
  | 'S11'
  | 'S12'
  | 'S13'
  | 'S14';

export type Language = 'ur' | 'roman' | 'en';

export type TextScale = 'small' | 'medium' | 'large' | 'xlarge';

export type TimeOfDay = 'morning' | 'afternoon' | 'night';

export type StripPreset =
  | 'panadol_silver_white'
  | 'glucophage_blue_oval'
  | 'tenormin_amber_round'
  | 'calcium_green_capsule'
  | 'custom_teal';

export type ScreenStateMode = 'ideal' | 'empty' | 'loading' | 'error';

export interface DoseSlot {
  id: string;
  timeOfDay: TimeOfDay;
  timeLabel: string; // e.g., "08:00"
  pillCount: number;
}

export interface Medicine {
  id: string;
  name: string;
  urduName: string;
  photoUri?: string;
  stripPreset: StripPreset;
  slots: DoseSlot[];
  remainingPills: number;
  lowStockThreshold: number;
  lastTakenLabel?: string;
}

export interface DoseLog {
  id: string;
  dateKey: string; // YYYY-MM-DD
  medicineId: string;
  slotId: string;
  timeOfDay: TimeOfDay;
  scheduledTime: string;
  takenAtTime: string; // e.g. "08:05"
  takenTimestamp: number;
}

export interface SnoozedDose {
  medicineId: string;
  slotId: string;
  snoozedUntil: number;
}

export interface ContactInfo {
  name: string;
  relationOrStore: string;
  phone: string;
}

export interface AppSettings {
  language: Language;
  textScale: TextScale;
  autoSpeak: boolean;
  pinEnabled: boolean;
  pinCode: string;
  autoAlertFamily: boolean;
  walkthroughCompleted: boolean;
  setupCompleted: boolean;
  familyContact: ContactInfo;
  pharmacistContact: ContactInfo;
}

export interface DueDoseItem {
  medicine: Medicine;
  slot: DoseSlot;
  isTakenToday: boolean;
  takenAtTime?: string;
  snoozedUntil?: number;
}

export interface ConfirmationRecord {
  medicineName: string;
  urduName: string;
  takenAtTime: string;
  nextMedicineName?: string;
  nextTimeLabel?: string;
}
