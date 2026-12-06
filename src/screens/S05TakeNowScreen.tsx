import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { getTimeOfDayLabel } from '../i18n/translations';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { MedicinePhoto } from '../components/MedicinePhoto';
import { PillQuantity } from '../components/PillQuantity';
import { PrimaryButton } from '../components/PrimaryButton';
import { ErrorStateView } from '../components/StateViews';

export const S05TakeNowScreen: React.FC = () => {
  const {
    t,
    settings,
    todaysDoses,
    selectedMedicineId,
    selectedSlotId,
    takeDose,
    snoozeDose,
    navigate,
    goBack,
    goHome,
    screenStateMode,
    setScreenStateMode,
    setScreenSpeechText,
  } = useApp();

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const doseItem =
    todaysDoses.find(
      (d) => d.medicine.id === selectedMedicineId && d.slot.id === selectedSlotId
    ) ?? todaysDoses[0];

  const medName = doseItem
    ? settings.language === 'ur'
      ? doseItem.medicine.urduName
      : doseItem.medicine.name
    : '';

  useEffect(() => {
    if (!doseItem) return;
    if (doseItem.isTakenToday) {
      setScreenSpeechText(
        `${t.takeNowTitle}. ${medName}. ${t.alreadyTakenNotice} ${doseItem.takenAtTime || ''}`
      );
    } else {
      setScreenSpeechText(
        `${t.takeNowTitle}. ${medName}. ${doseItem.slot.pillCount} ${t.pillPlural}. ${t.takenBtn}`
      );
    }
  }, [doseItem, medName, setScreenSpeechText, t]);

  if (!doseItem) {
    return (
      <ScreenLayout title={t.takeNowTitle} onBack={goBack}>
        <PrimaryButton label={t.navHome} onPress={goHome} />
      </ScreenLayout>
    );
  }

  const handleTaken = async () => {
    setSaveError(false);
    setSaving(true);
    await new Promise((r) => setTimeout(r, 350));
    const ok = await takeDose(doseItem.medicine.id, doseItem.slot.id);
    setSaving(false);
    if (!ok) {
      setSaveError(true);
      return;
    }
    navigate('S06');
  };

  const handleNotNow = () => {
    snoozeDose(doseItem.medicine.id, doseItem.slot.id);
    goHome();
  };

  const tod = getTimeOfDayLabel(doseItem.slot.timeOfDay, settings.language);

  return (
    <ScreenLayout title={t.takeNowTitle} onBack={goBack}>
      {/* Summary Card: Large Photo + Name + Pill Shapes */}
      <View style={styles.summaryCard}>
        <MedicinePhoto
          photoUri={doseItem.medicine.photoUri}
          stripPreset={doseItem.medicine.stripPreset}
          size="large"
        />
        <AppText variant="title" bold align="center">
          {medName}
        </AppText>
        <AppText variant="body" color={COLORS.textSecondary} align="center">
          {`${tod} — ${doseItem.slot.timeLabel}`}
        </AppText>
        <PillQuantity count={doseItem.slot.pillCount} large />
      </View>

      {/* Error State (P3 Table 8) */}
      {saveError || screenStateMode === 'error' ? (
        <ErrorStateView
          title={t.saveErrorTitle}
          subtitle={t.saveErrorSub}
          retryLabel={t.tryAgain}
          onRetry={() => {
            setScreenStateMode('ideal');
            setSaveError(false);
          }}
        />
      ) : doseItem.isTakenToday ? (
        /* NFR-05: Duplicate Dose Prevention — replace Taken button with earlier confirmation time */
        <View style={styles.alreadyTakenCard}>
          <Ionicons name="checkmark-circle" size={38} color={COLORS.success} />
          <AppText variant="heading" bold color={COLORS.success} align="center">
            {t.alreadyTakenNotice}
          </AppText>
          {doseItem.takenAtTime ? (
            <AppText variant="body" bold color={COLORS.textPrimary} align="center">
              {`${t.takenBadge}: ${doseItem.takenAtTime}`}
            </AppText>
          ) : null}
          <PrimaryButton label={t.navHome} onPress={goHome} variant="outline" />
        </View>
      ) : (
        <View style={styles.actions}>
          <PrimaryButton
            label={saving ? t.savingDose : t.takenBtn}
            onPress={handleTaken}
            loading={saving || screenStateMode === 'loading'}
            icon="checkmark-circle-outline"
          />
          <PrimaryButton
            label={t.notNowBtn}
            subLabel={t.notNowSub}
            onPress={handleNotNow}
            variant="outline"
          />
        </View>
      )}

      {doseItem.medicine.lastTakenLabel ? (
        <AppText variant="caption" color={COLORS.textSecondary} align="center">
          {`${t.lastTakenPrefix} ${t.yesterdayLabel}، ${doseItem.medicine.lastTakenLabel}`}
        </AppText>
      ) : null}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  alreadyTakenCard: {
    backgroundColor: COLORS.successLight,
    borderRadius: RADII.lg,
    borderWidth: 2,
    borderColor: COLORS.success,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actions: {
    gap: TOUCH_TARGET.gap,
  },
});
