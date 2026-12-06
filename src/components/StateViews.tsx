import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { AppText } from './AppText';
import { PrimaryButton } from './PrimaryButton';

interface EmptyStateProps {
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

export const EmptyStateView: React.FC<EmptyStateProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
}) => (
  <View style={styles.card}>
    <View style={styles.iconCircle}>
      <Ionicons name="medkit-outline" size={38} color={COLORS.primary} />
    </View>
    <AppText variant="heading" bold align="center">
      {title}
    </AppText>
    <AppText variant="body" color={COLORS.textSecondary} align="center">
      {subtitle}
    </AppText>
    {actionLabel && onAction ? (
      <View style={styles.btnWrap}>
        <PrimaryButton label={actionLabel} onPress={onAction} />
      </View>
    ) : null}
    {secondaryLabel && onSecondary ? (
      <View style={styles.btnWrap}>
        <PrimaryButton label={secondaryLabel} onPress={onSecondary} variant="outline" />
      </View>
    ) : null}
  </View>
);

interface ErrorStateProps {
  title: string;
  subtitle: string;
  retryLabel: string;
  onRetry: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

export const ErrorStateView: React.FC<ErrorStateProps> = ({
  title,
  subtitle,
  retryLabel,
  onRetry,
  secondaryLabel,
  onSecondary,
}) => (
  <View style={[styles.card, styles.errorCard]}>
    <View style={[styles.iconCircle, styles.errorIconCircle]}>
      <Ionicons name="alert-circle-outline" size={40} color={COLORS.danger} />
    </View>
    <AppText variant="heading" bold color={COLORS.danger} align="center">
      {title}
    </AppText>
    <AppText variant="body" color={COLORS.textSecondary} align="center">
      {subtitle}
    </AppText>
    <View style={styles.btnWrap}>
      <PrimaryButton label={retryLabel} onPress={onRetry} icon="refresh" />
    </View>
    {secondaryLabel && onSecondary ? (
      <View style={styles.btnWrap}>
        <PrimaryButton label={secondaryLabel} onPress={onSecondary} variant="outline" />
      </View>
    ) : null}
  </View>
);

export const LoadingSkeletonView: React.FC<{ label: string; rows?: number }> = ({
  label,
  rows = 3,
}) => (
  <View style={styles.skeletonContainer}>
    {Array.from({ length: rows }).map((_, i) => (
      <View key={i} style={styles.skeletonCard}>
        <View style={styles.skeletonBox} />
        <View style={styles.skeletonLines}>
          <View style={[styles.skeletonLine, { width: '70%' }]} />
          <View style={[styles.skeletonLine, { width: '45%' }]} />
        </View>
      </View>
    ))}
    <AppText variant="body" color={COLORS.textSecondary} align="center" style={{ marginTop: SPACING.sm }}>
      {label}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  errorCard: {
    borderColor: COLORS.danger,
    backgroundColor: '#FFFDFD',
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  errorIconCircle: {
    backgroundColor: COLORS.dangerLight,
  },
  btnWrap: {
    width: '100%',
    marginTop: SPACING.xs,
  },
  skeletonContainer: {
    gap: SPACING.md,
  },
  skeletonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  skeletonBox: {
    width: 64,
    height: 64,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.skeleton,
  },
  skeletonLines: {
    flex: 1,
    gap: SPACING.sm,
  },
  skeletonLine: {
    height: 16,
    borderRadius: 6,
    backgroundColor: COLORS.skeletonDark,
  },
});
