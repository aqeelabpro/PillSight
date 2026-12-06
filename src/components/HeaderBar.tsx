import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { AppText } from './AppText';

interface HeaderBarProps {
  title: string;
  onBack?: () => void;
  rightText?: string;
  backLabel?: string;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  onBack,
  rightText,
  backLabel,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftRow}>
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            accessibilityRole="button"
            accessibilityLabel={backLabel || 'Back'}
          >
            <Ionicons name="arrow-back" size={26} color={COLORS.textPrimary} />
          </TouchableOpacity>
        )}
        <AppText variant="title" bold numberOfLines={1} style={styles.title}>
          {title}
        </AppText>
      </View>
      {rightText ? (
        <View style={styles.rightBadge}>
          <AppText variant="caption" bold color={COLORS.textSecondary}>
            {rightText}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.border,
    minHeight: 64,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.sm,
  },
  backBtn: {
    minWidth: TOUCH_TARGET.minHeight,
    minHeight: TOUCH_TARGET.minHeight,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceMuted,
  },
  title: {
    flexShrink: 1,
  },
  rightBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.surfaceMuted,
  },
});
