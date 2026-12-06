import React from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { AppText } from './AppText';

interface PrimaryButtonProps {
  label: string;
  subLabel?: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  subLabel,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
}) => {
  const isPrimary = variant === 'primary';
  const isDanger = variant === 'danger';
  const isOutline = variant === 'outline' || variant === 'secondary';

  const bgColor = isPrimary
    ? COLORS.primary
    : isDanger
    ? COLORS.danger
    : COLORS.surface;
  const borderColor = isPrimary
    ? COLORS.primary
    : isDanger
    ? COLORS.danger
    : COLORS.borderStrong;
  const textColor = isPrimary || isDanger ? COLORS.textOnPrimary : COLORS.textPrimary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.82}
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          borderColor,
          opacity: disabled ? 0.55 : 1,
        },
        isPrimary && styles.primaryShadow,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <View style={styles.inner}>
          <View style={styles.row}>
            {icon && <Ionicons name={icon} size={24} color={textColor} />}
            <AppText variant="button" bold color={textColor} align="center">
              {label}
            </AppText>
          </View>
          {subLabel ? (
            <AppText
              variant="caption"
              color={isOutline ? COLORS.textSecondary : COLORS.textOnPrimary}
              align="center"
            >
              {subLabel}
            </AppText>
          ) : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: TOUCH_TARGET.primaryHeight,
    borderRadius: RADII.md,
    borderWidth: 2,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryShadow: {
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 1,
    paddingHorizontal: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    flexShrink: 1,
  },
});
