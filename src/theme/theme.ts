import { TextScale } from '../types';

export const COLORS = {
  background: '#F5F7F9',
  surface: '#FFFFFF',
  surfaceMuted: '#EDF1F5',
  border: '#CBD5E1',
  borderStrong: '#94A3B8',

  // Primary calm medical teal (WCAG AA > 6.3:1 with white text)
  primary: '#0F6B5B',
  primaryDark: '#0A4E42',
  primaryLight: '#E6F4F1',

  // Text
  textPrimary: '#111827',
  textSecondary: '#475569',
  textMuted: '#64748B',
  textOnPrimary: '#FFFFFF',

  // Status
  success: '#15803D',
  successLight: '#DCFCE7',
  warning: '#B45309',
  warningLight: '#FEF3C7',
  danger: '#B91C1C',
  dangerLight: '#FEE2E2',

  // Skeleton
  skeleton: '#DCE3EA',
  skeletonDark: '#C3CED9',
} as const;

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
} as const;

export const RADII = {
  sm: 10,
  md: 16,
  lg: 22,
  full: 999,
} as const;

// NFR-07: >= 11mm (~48-56dp) interactive target with >= 2mm (~8dp) spacing
export const TOUCH_TARGET = {
  minHeight: 54,
  primaryHeight: 62,
  gap: 10,
} as const;

export const FONTS = {
  nastaliqRegular: 'NotoNastaliqUrdu_400Regular',
  nastaliqMedium: 'NotoNastaliqUrdu_500Medium',
  nastaliqSemiBold: 'NotoNastaliqUrdu_600SemiBold',
  nastaliqBold: 'NotoNastaliqUrdu_700Bold',
} as const;

export const TEXT_SCALE_MULTIPLIER: Record<TextScale, number> = {
  small: 0.9,
  medium: 1.0,
  large: 1.16,
  xlarge: 1.32,
};
