import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, Rect } from 'react-native-svg';
import { COLORS, RADII } from '../theme/theme';
import { StripPreset } from '../types';

interface MedicinePhotoProps {
  photoUri?: string;
  stripPreset: StripPreset;
  size?: 'small' | 'medium' | 'large';
}

const DIMENSIONS = {
  small: { width: 64, height: 64 },
  medium: { width: 96, height: 96 },
  large: { width: 170, height: 126 },
};

const PRESET_PALETTES: Record<
  StripPreset,
  { foil: string; foilBorder: string; pill: string; pillAccent: string; shape: 'oval' | 'round' | 'capsule' }
> = {
  panadol_silver_white: {
    foil: '#E2E8F0',
    foilBorder: '#94A3B8',
    pill: '#FFFFFF',
    pillAccent: '#CBD5E1',
    shape: 'oval',
  },
  glucophage_blue_oval: {
    foil: '#DBEAFE',
    foilBorder: '#3B82F6',
    pill: '#FFFFFF',
    pillAccent: '#93C5FD',
    shape: 'oval',
  },
  tenormin_amber_round: {
    foil: '#FEF3C7',
    foilBorder: '#D97706',
    pill: '#FDE68A',
    pillAccent: '#B45309',
    shape: 'round',
  },
  calcium_green_capsule: {
    foil: '#DCFCE7',
    foilBorder: '#16A34A',
    pill: '#22C55E',
    pillAccent: '#F0FDF4',
    shape: 'capsule',
  },
  custom_teal: {
    foil: '#CCFBF1',
    foilBorder: '#0F766E',
    pill: '#FFFFFF',
    pillAccent: '#5EEAD4',
    shape: 'round',
  },
};

export const MedicinePhoto: React.FC<MedicinePhotoProps> = ({
  photoUri,
  stripPreset,
  size = 'medium',
}) => {
  const dim = DIMENSIONS[size];

  if (photoUri) {
    return (
      <View style={[styles.frame, dim]}>
        <Image source={{ uri: photoUri }} style={styles.image} resizeMode="cover" />
      </View>
    );
  }

  const palette = PRESET_PALETTES[stripPreset] ?? PRESET_PALETTES.panadol_silver_white;

  return (
    <View style={[styles.frame, dim, { backgroundColor: palette.foil, borderColor: palette.foilBorder }]}>
      <Svg width="100%" height="100%" viewBox="0 0 120 90">
        {/* Blister card */}
        <Rect
          x="8"
          y="8"
          width="104"
          height="74"
          rx="10"
          fill={palette.foil}
          stroke={palette.foilBorder}
          strokeWidth="2.5"
        />
        {/* 2x3 grid of distinct pills */}
        {[28, 60, 92].map((cx) =>
          [30, 60].map((cy) => {
            const key = `${cx}-${cy}`;
            if (palette.shape === 'round') {
              return (
                <Circle
                  key={key}
                  cx={cx}
                  cy={cy}
                  r="10"
                  fill={palette.pill}
                  stroke={palette.pillAccent}
                  strokeWidth="2"
                />
              );
            }
            if (palette.shape === 'capsule') {
              return (
                <React.Fragment key={key}>
                  <Rect
                    x={cx - 12}
                    y={cy - 6}
                    width="24"
                    height="12"
                    rx="6"
                    fill={palette.pill}
                    stroke={palette.foilBorder}
                    strokeWidth="1.5"
                  />
                  <Rect
                    x={cx}
                    y={cy - 6}
                    width="12"
                    height="12"
                    rx="6"
                    fill={palette.pillAccent}
                  />
                </React.Fragment>
              );
            }
            return (
              <Ellipse
                key={key}
                cx={cx}
                cy={cy}
                rx="12"
                ry="7"
                fill={palette.pill}
                stroke={palette.pillAccent}
                strokeWidth="2"
              />
            );
          })
        )}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceMuted,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
