import React, { useEffect } from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { getTimeOfDayLabel } from '../i18n/translations';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { MedicinePhoto } from '../components/MedicinePhoto';
import { PrimaryButton } from '../components/PrimaryButton';
import {
  EmptyStateView,
  ErrorStateView,
  LoadingSkeletonView,
} from '../components/StateViews';

export const S07MyMedicinesScreen: React.FC = () => {
  const {
    t,
    settings,
    medicines,
    navigate,
    goBack,
    screenStateMode,
    setScreenStateMode,
    setScreenSpeechText,
  } = useApp();

  useEffect(() => {
    const names = medicines
      .map((m) => (settings.language === 'ur' ? m.urduName : m.name))
      .join('، ');
    setScreenSpeechText(`${t.myMedsTitle}. ${names || t.myMedsEmptyTitle}`);
  }, [medicines, setScreenSpeechText, settings.language, t]);

  const handleCallPharmacist = () => {
    Linking.openURL(`tel:${settings.pharmacistContact.phone.replace(/\s+/g, '')}`).catch(() => {});
  };

  return (
    <ScreenLayout title={t.myMedsTitle} onBack={goBack}>
      {screenStateMode === 'loading' ? (
        <LoadingSkeletonView label={t.loadingText} rows={4} />
      ) : screenStateMode === 'error' ? (
        <ErrorStateView
          title={t.myMedsErrorTitle}
          subtitle={t.myMedsErrorSub}
          retryLabel={t.tryAgain}
          onRetry={() => setScreenStateMode('ideal')}
          secondaryLabel={t.callPharmacistBtn}
          onSecondary={handleCallPharmacist}
        />
      ) : screenStateMode === 'empty' || medicines.length === 0 ? (
        <EmptyStateView
          title={t.myMedsEmptyTitle}
          subtitle={t.myMedsEmptySub}
          actionLabel={t.addMedicineBtn}
          onAction={() => {
            setScreenStateMode('ideal');
            navigate('S09');
          }}
          secondaryLabel={t.callPharmacistBtn}
          onSecondary={handleCallPharmacist}
        />
      ) : (
        <>
          {/* Single column of large photos (no typed search) */}
          <View style={styles.list}>
            {medicines.map((med) => {
              const medName = settings.language === 'ur' ? med.urduName : med.name;
              const firstSlot = med.slots[0];
              const scheduleSummary = firstSlot
                ? `${getTimeOfDayLabel(firstSlot.timeOfDay, settings.language)} ${firstSlot.timeLabel} — ${firstSlot.pillCount} ${
                    firstSlot.pillCount === 1 ? t.pillSingular : t.pillPlural
                  }`
                : '';

              return (
                <TouchableOpacity
                  key={med.id}
                  style={styles.medCard}
                  onPress={() => navigate('S08', { medicineId: med.id })}
                  accessibilityRole="button"
                >
                  <MedicinePhoto
                    photoUri={med.photoUri}
                    stripPreset={med.stripPreset}
                    size="medium"
                  />
                  <View style={styles.medInfo}>
                    <AppText variant="heading" bold>
                      {medName}
                    </AppText>
                    <AppText variant="body" color={COLORS.textSecondary}>
                      {scheduleSummary}
                    </AppText>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color={COLORS.textMuted} />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* No photo match -> Call Pharmacist directly */}
          <View style={styles.helpSection}>
            <AppText variant="body" bold color={COLORS.textSecondary} align="center">
              {t.noPhotoMatchPrompt}
            </AppText>
            <PrimaryButton
              label={t.callPharmacistBtn}
              onPress={handleCallPharmacist}
              icon="call"
            />
            <PrimaryButton
              label={t.addMedicineBtn}
              onPress={() => navigate('S09')}
              variant="outline"
              icon="add-circle-outline"
            />
          </View>
        </>
      )}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  list: {
    gap: SPACING.md,
  },
  medCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  medInfo: {
    flex: 1,
    gap: 2,
  },
  helpSection: {
    marginTop: SPACING.sm,
    gap: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
