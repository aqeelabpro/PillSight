import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';

export const S06DoseConfirmationScreen: React.FC = () => {
  const { t, settings, lastConfirmation, goHome, setScreenSpeechText } = useApp();

  const medName = lastConfirmation
    ? settings.language === 'ur'
      ? lastConfirmation.urduName
      : lastConfirmation.medicineName
    : '';

  useEffect(() => {
    if (!lastConfirmation) return;
    const nextPart = lastConfirmation.nextMedicineName
      ? `${t.nextDoseToday}: ${lastConfirmation.nextMedicineName} ${lastConfirmation.nextTimeLabel || ''}`
      : t.noMoreDosesToday;
    setScreenSpeechText(
      `${t.confirmHeading}. ${medName} ${lastConfirmation.takenAtTime}. ${nextPart}`
    );
  }, [lastConfirmation, medName, setScreenSpeechText, t]);

  return (
    <ScreenLayout title={t.confirmTitle}>
      <View style={styles.confirmCard}>
        <View style={styles.checkCircle}>
          <Ionicons name="checkmark" size={56} color={COLORS.textOnPrimary} />
        </View>
        <AppText variant="title" bold color={COLORS.success} align="center">
          {t.confirmHeading}
        </AppText>
        {lastConfirmation ? (
          <AppText variant="heading" bold align="center">
            {`${medName} — ${lastConfirmation.takenAtTime}`}
          </AppText>
        ) : null}
      </View>

      <View style={styles.nextCard}>
        <AppText variant="caption" bold color={COLORS.textSecondary}>
          {t.nextDoseToday}
        </AppText>
        <AppText variant="heading" bold>
          {lastConfirmation?.nextMedicineName
            ? `${lastConfirmation.nextMedicineName} — ${lastConfirmation.nextTimeLabel}`
            : t.noMoreDosesToday}
        </AppText>
      </View>

      <PrimaryButton label={t.done} onPress={goHome} icon="home-outline" />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  confirmCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 2,
    borderColor: COLORS.success,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  checkCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  nextCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: 4,
  },
});
