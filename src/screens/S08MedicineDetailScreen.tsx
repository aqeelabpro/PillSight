import React, { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { getTimeOfDayLabel } from '../i18n/translations';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { MedicinePhoto } from '../components/MedicinePhoto';
import { PillQuantity } from '../components/PillQuantity';
import { PrimaryButton } from '../components/PrimaryButton';

export const S08MedicineDetailScreen: React.FC = () => {
  const {
    t,
    settings,
    medicines,
    todaysDoses,
    selectedMedicineId,
    undoDoseToday,
    navigate,
    goBack,
    setScreenSpeechText,
  } = useApp();

  const med = medicines.find((m) => m.id === selectedMedicineId) ?? medicines[0];
  const medName = med ? (settings.language === 'ur' ? med.urduName : med.name) : '';

  useEffect(() => {
    if (!med) return;
    setScreenSpeechText(
      `${medName}. ${t.remainingPillsLabel}: ${med.remainingPills}. ${t.whenToTake}`
    );
  }, [med, medName, setScreenSpeechText, t]);

  if (!med) {
    return (
      <ScreenLayout title={t.myMedsTitle} onBack={goBack}>
        <PrimaryButton label={t.goBack} onPress={goBack} />
      </ScreenLayout>
    );
  }

  const medDosesToday = todaysDoses.filter((d) => d.medicine.id === med.id);

  return (
    <ScreenLayout title={medName} onBack={goBack}>
      <View style={styles.photoCard}>
        <MedicinePhoto photoUri={med.photoUri} stripPreset={med.stripPreset} size="large" />
        <AppText variant="body" bold color={COLORS.textSecondary}>
          {`${t.remainingPillsLabel}: ${med.remainingPills}`}
        </AppText>
      </View>

      {/* Schedule */}
      <View style={styles.sectionCard}>
        <AppText variant="heading" bold>
          {t.whenToTake}
        </AppText>
        {med.slots.map((slot) => {
          const doseEntry = medDosesToday.find((d) => d.slot.id === slot.id);
          return (
            <View key={slot.id} style={styles.slotRow}>
              <View style={styles.slotLeft}>
                <AppText variant="body" bold>
                  {`${getTimeOfDayLabel(slot.timeOfDay, settings.language)} ${slot.timeLabel}`}
                </AppText>
                <PillQuantity count={slot.pillCount} />
              </View>

              {doseEntry?.isTakenToday && (
                <View style={styles.undoBox}>
                  <View style={styles.takenBadge}>
                    <Ionicons name="checkmark" size={16} color={COLORS.success} />
                    <AppText variant="caption" bold color={COLORS.success}>
                      {`${t.takenBadge} ${doseEntry.takenAtTime || ''}`}
                    </AppText>
                  </View>
                  <TouchableOpacity
                    onPress={() => undoDoseToday(med.id, slot.id)}
                    style={styles.undoBtn}
                    accessibilityRole="button"
                  >
                    <AppText variant="caption" bold color={COLORS.danger}>
                      {t.undoDoseBtn}
                    </AppText>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label={t.editMedicineBtn}
          onPress={() => navigate('S09', { editMedicineId: med.id })}
          variant="outline"
          icon="create-outline"
        />
        <PrimaryButton
          label={t.callPharmacistBtn}
          onPress={() => navigate('S11')}
          icon="call"
        />
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  photoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  slotRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    gap: SPACING.sm,
  },
  slotLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  undoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.successLight,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  takenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  undoBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.dangerLight,
  },
  actions: {
    gap: SPACING.sm,
  },
});
