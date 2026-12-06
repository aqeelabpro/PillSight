import React, { useEffect } from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { getTimeOfDayLabel } from '../i18n/translations';
import { formatReadableDate, getDateKey } from '../data/seedData';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { MedicinePhoto } from '../components/MedicinePhoto';
import { PillQuantity } from '../components/PillQuantity';
import { PrimaryButton } from '../components/PrimaryButton';
import {
  EmptyStateView,
  ErrorStateView,
  LoadingSkeletonView,
} from '../components/StateViews';

export const S04HomeScreen: React.FC = () => {
  const {
    t,
    settings,
    todaysDoses,
    primaryDueDose,
    lowStockMedicines,
    navigate,
    screenStateMode,
    setScreenStateMode,
    setScreenSpeechText,
  } = useApp();

  const rawDate = formatReadableDate(getDateKey(0));
  const todayFormatted = rawDate === 'TODAY' ? t.todayLabel : rawDate;
  const totalToday = todaysDoses.length;
  const takenToday = todaysDoses.filter((d) => d.isTakenToday).length;

  useEffect(() => {
    if (screenStateMode === 'empty' || totalToday === 0) {
      setScreenSpeechText(`${t.homeTitle}. ${t.homeEmptyTitle}. ${t.homeEmptySub}`);
      return;
    }
    if (primaryDueDose) {
      const medLabel =
        settings.language === 'ur'
          ? primaryDueDose.medicine.urduName
          : primaryDueDose.medicine.name;
      const tod = getTimeOfDayLabel(primaryDueDose.slot.timeOfDay, settings.language);
      setScreenSpeechText(
        `${t.homeTitle}. ${medLabel}. ${tod} ${primaryDueDose.slot.timeLabel}. ${primaryDueDose.slot.pillCount} ${t.pillPlural}. ${t.takeNowBtn}`
      );
    } else {
      setScreenSpeechText(`${t.homeTitle}. ${t.allDoneToday}`);
    }
  }, [primaryDueDose, screenStateMode, setScreenSpeechText, settings.language, t, totalToday]);

  const handleCallPharmacist = () => {
    Linking.openURL(`tel:${settings.pharmacistContact.phone.replace(/\s+/g, '')}`).catch(() => {});
  };

  const remainingDoses = todaysDoses.filter(
    (d) => !(primaryDueDose && d.medicine.id === primaryDueDose.medicine.id && d.slot.id === primaryDueDose.slot.id)
  );

  return (
    <ScreenLayout title={t.homeTitle} rightText={todayFormatted} isHomeActive>
      {/* Low stock subtle alert banner -> S-12 */}
      {screenStateMode === 'ideal' && lowStockMedicines.length > 0 && (
        <TouchableOpacity
          style={styles.lowStockBanner}
          onPress={() => navigate('S12')}
          accessibilityRole="button"
        >
          <View style={styles.bannerIconBox}>
            <Ionicons name="warning-outline" size={22} color={COLORS.warning} />
          </View>
          <AppText variant="body" bold color={COLORS.warning} style={{ flex: 1 }}>
            {`${lowStockMedicines.length} ${t.runningLowBanner}`}
          </AppText>
          <Ionicons name="chevron-forward" size={20} color={COLORS.warning} />
        </TouchableOpacity>
      )}

      {/* State Handling (P3 Table 8 & Figure 11) */}
      {screenStateMode === 'loading' ? (
        <LoadingSkeletonView label={t.loadingText} rows={3} />
      ) : screenStateMode === 'error' ? (
        <ErrorStateView
          title={t.homeErrorTitle}
          subtitle={t.homeErrorSub}
          retryLabel={t.tryAgain}
          onRetry={() => setScreenStateMode('ideal')}
          secondaryLabel={t.callPharmacistBtn}
          onSecondary={handleCallPharmacist}
        />
      ) : screenStateMode === 'empty' || totalToday === 0 ? (
        <EmptyStateView
          title={t.homeEmptyTitle}
          subtitle={t.homeEmptySub}
          actionLabel={t.homeEmptyBtn}
          onAction={() => {
            setScreenStateMode('ideal');
            navigate('S07');
          }}
        />
      ) : (
        <>
          {/* Primary Due Dose Card */}
          {primaryDueDose ? (
            <View style={styles.dueCard}>
              <View style={styles.dueTopRow}>
                <MedicinePhoto
                  photoUri={primaryDueDose.medicine.photoUri}
                  stripPreset={primaryDueDose.medicine.stripPreset}
                  size="medium"
                />
                <View style={styles.dueInfo}>
                  <View style={styles.dueBadge}>
                    <AppText variant="caption" bold color={COLORS.primary}>
                      {primaryDueDose.snoozedUntil ? t.snoozedBadge : t.dueNowBadge}
                    </AppText>
                  </View>
                  <AppText variant="heading" bold>
                    {settings.language === 'ur'
                      ? primaryDueDose.medicine.urduName
                      : primaryDueDose.medicine.name}
                  </AppText>
                  <AppText variant="body" color={COLORS.textSecondary}>
                    {`${getTimeOfDayLabel(primaryDueDose.slot.timeOfDay, settings.language)} ${primaryDueDose.slot.timeLabel}`}
                  </AppText>
                </View>
              </View>

              <View style={styles.pillCountBox}>
                <PillQuantity count={primaryDueDose.slot.pillCount} />
              </View>

              <PrimaryButton
                label={t.takeNowBtn}
                onPress={() =>
                  navigate('S05', {
                    medicineId: primaryDueDose.medicine.id,
                    slotId: primaryDueDose.slot.id,
                  })
                }
              />
            </View>
          ) : (
            <View style={styles.allDoneCard}>
              <Ionicons name="checkmark-circle" size={44} color={COLORS.success} />
              <AppText variant="heading" bold color={COLORS.success} align="center">
                {t.allDoneToday}
              </AppText>
            </View>
          )}

          {/* Today's remaining medicines */}
          {remainingDoses.length > 0 && (
            <View style={styles.section}>
              <AppText variant="body" bold color={COLORS.textSecondary}>
                {t.todaysRemaining}
              </AppText>
              <View style={styles.listGap}>
                {remainingDoses.map((item) => {
                  const medName =
                    settings.language === 'ur' ? item.medicine.urduName : item.medicine.name;
                  const tod = getTimeOfDayLabel(item.slot.timeOfDay, settings.language);
                  return (
                    <TouchableOpacity
                      key={`${item.medicine.id}-${item.slot.id}`}
                      style={styles.doseRow}
                      onPress={() =>
                        navigate('S05', {
                          medicineId: item.medicine.id,
                          slotId: item.slot.id,
                        })
                      }
                      accessibilityRole="button"
                    >
                      <MedicinePhoto
                        photoUri={item.medicine.photoUri}
                        stripPreset={item.medicine.stripPreset}
                        size="small"
                      />
                      <View style={styles.doseRowText}>
                        <AppText variant="body" bold>
                          {medName}
                        </AppText>
                        <AppText variant="caption" color={COLORS.textSecondary}>
                          {`${tod} ${item.slot.timeLabel}`}
                        </AppText>
                      </View>
                      <View
                        style={[
                          styles.statusCircle,
                          item.isTakenToday && styles.statusCircleDone,
                        ]}
                      >
                        {item.isTakenToday && (
                          <Ionicons name="checkmark" size={20} color={COLORS.textOnPrimary} />
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </>
      )}

      {/* 4 Main Destination Tiles in two clean 2-column rows (HCI Gestalt grouping + Fitts's Law) */}
      <View style={styles.gridContainer}>
        <View style={styles.gridRow}>
          <TouchableOpacity
            style={styles.tile}
            activeOpacity={0.8}
            onPress={() => navigate('S07')}
            accessibilityRole="button"
          >
            <View style={styles.tileIconCircle}>
              <Ionicons name="medkit-outline" size={30} color={COLORS.primary} />
            </View>
            <AppText variant="body" bold align="center">
              {t.tileMyMedicines}
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tile}
            activeOpacity={0.8}
            onPress={() => navigate('S10')}
            accessibilityRole="button"
          >
            <View style={styles.tileIconCircle}>
              <Ionicons name="calendar-outline" size={30} color={COLORS.primary} />
            </View>
            <AppText variant="body" bold align="center">
              {t.tilePastDays}
            </AppText>
            <View style={styles.progressBadge}>
              <Ionicons name="checkmark" size={14} color={COLORS.success} />
              <AppText variant="caption" bold color={COLORS.success}>
                {`${takenToday}/${totalToday}`}
              </AppText>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.gridRow}>
          <TouchableOpacity
            style={styles.tile}
            activeOpacity={0.8}
            onPress={() => navigate('S11')}
            accessibilityRole="button"
          >
            <View style={styles.tileIconCircle}>
              <Ionicons name="people-outline" size={30} color={COLORS.primary} />
            </View>
            <AppText variant="body" bold align="center">
              {t.tileFamilyHelp}
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tile}
            activeOpacity={0.8}
            onPress={() => navigate('S13')}
            accessibilityRole="button"
          >
            <View style={styles.tileIconCircle}>
              <Ionicons name="settings-outline" size={30} color={COLORS.primary} />
            </View>
            <AppText variant="body" bold align="center">
              {t.tileSettings}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  lowStockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warningLight,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.warning,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  bannerIconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dueCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 2,
    borderColor: COLORS.primary,
    padding: SPACING.md,
    gap: SPACING.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  dueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  dueInfo: {
    flex: 1,
    gap: 4,
  },
  dueBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: RADII.full,
  },
  pillCountBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
  },
  allDoneCard: {
    backgroundColor: COLORS.successLight,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.success,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  section: {
    gap: SPACING.sm,
  },
  listGap: {
    gap: SPACING.sm,
  },
  doseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
    minHeight: TOUCH_TARGET.minHeight,
  },
  doseRowText: {
    flex: 1,
    gap: 2,
  },
  statusCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCircleDone: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  gridContainer: {
    gap: SPACING.md,
    marginTop: SPACING.xs,
  },
  gridRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  tile: {
    flex: 1,
    minHeight: 132,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  tileIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: RADII.full,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
});
