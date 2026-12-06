import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { MedicinePhoto } from '../components/MedicinePhoto';
import { PrimaryButton } from '../components/PrimaryButton';
import { EmptyStateView } from '../components/StateViews';

export const S12RunningLowScreen: React.FC = () => {
  const {
    t,
    settings,
    lowStockMedicines,
    navigate,
    goBack,
    setScreenSpeechText,
  } = useApp();

  useEffect(() => {
    setScreenSpeechText(
      lowStockMedicines.length > 0
        ? `${t.runningLowTitle}. ${lowStockMedicines.length} ${t.runningLowBanner}`
        : `${t.runningLowTitle}. ${t.runningLowEmptyTitle}`
    );
  }, [lowStockMedicines.length, setScreenSpeechText, t]);

  return (
    <ScreenLayout title={t.runningLowTitle} onBack={goBack}>
      {lowStockMedicines.length === 0 ? (
        <EmptyStateView
          title={t.runningLowEmptyTitle}
          subtitle={t.runningLowEmptySub}
          actionLabel={t.goBack}
          onAction={goBack}
        />
      ) : (
        <>
          <View style={styles.banner}>
            <Ionicons name="alert-circle" size={26} color={COLORS.warning} />
            <AppText variant="heading" bold color={COLORS.warning}>
              {`${lowStockMedicines.length} ${t.runningLowBanner}`}
            </AppText>
          </View>

          {lowStockMedicines.map((med) => {
            const dailyPills = Math.max(
              1,
              med.slots.reduce((sum, s) => sum + s.pillCount, 0)
            );
            const daysLeft = Math.max(1, Math.floor(med.remainingPills / dailyPills));
            const medName = settings.language === 'ur' ? med.urduName : med.name;

            return (
              <View key={med.id} style={styles.medCard}>
                <MedicinePhoto
                  photoUri={med.photoUri}
                  stripPreset={med.stripPreset}
                  size="medium"
                />
                <View style={styles.medInfo}>
                  <AppText variant="heading" bold>
                    {medName}
                  </AppText>
                  <AppText variant="body" bold color={COLORS.warning}>
                    {`${daysLeft} ${t.daysLeftSuffix}`}
                  </AppText>
                </View>
              </View>
            );
          })}

          <View style={styles.actions}>
            <PrimaryButton
              label={t.tellPharmacistBtn}
              onPress={() => navigate('S11')}
              icon="call"
            />
            <PrimaryButton label={t.laterBtn} onPress={goBack} variant="outline" />
          </View>

          <AppText variant="caption" color={COLORS.textSecondary} align="center">
            {t.runningLowNote}
          </AppText>
        </>
      )}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.warningLight,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.warning,
    padding: SPACING.md,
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
    gap: 4,
  },
  actions: {
    gap: SPACING.sm,
  },
});
