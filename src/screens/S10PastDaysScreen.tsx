import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { formatReadableDate, getDateKey } from '../data/seedData';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import {
  EmptyStateView,
  ErrorStateView,
  LoadingSkeletonView,
} from '../components/StateViews';

export const S10PastDaysScreen: React.FC = () => {
  const {
    t,
    settings,
    medicines,
    logs,
    goBack,
    goHome,
    screenStateMode,
    setScreenStateMode,
    setScreenSpeechText,
  } = useApp();

  const [expandedDateKey, setExpandedDateKey] = useState<string | null>(getDateKey(0));

  const totalSlotsPerDay = Math.max(
    1,
    medicines.reduce((sum, m) => sum + m.slots.length, 0)
  );

  const dayKeys = [0, -1, -2, -3, -4].map((offset) => getDateKey(offset));

  useEffect(() => {
    setScreenSpeechText(`${t.pastDaysTitle}. ${t.pastDaysLegend}`);
  }, [setScreenSpeechText, t]);

  const getDayLabel = (dateKey: string, index: number): string => {
    if (index === 0) return t.todayLabel;
    if (index === 1) return t.yesterdayLabel;
    return formatReadableDate(dateKey);
  };

  return (
    <ScreenLayout title={t.pastDaysTitle} onBack={goBack}>
      {screenStateMode === 'loading' ? (
        <LoadingSkeletonView label={t.loadingText} rows={5} />
      ) : screenStateMode === 'error' ? (
        <ErrorStateView
          title={t.pastDaysErrorTitle}
          subtitle={t.pastDaysErrorSub}
          retryLabel={t.tryAgain}
          onRetry={() => setScreenStateMode('ideal')}
          secondaryLabel={t.goBack}
          onSecondary={goBack}
        />
      ) : screenStateMode === 'empty' || logs.length === 0 ? (
        <EmptyStateView
          title={t.pastDaysEmptyTitle}
          subtitle={t.pastDaysEmptySub}
          actionLabel={t.pastDaysOpenToday}
          onAction={() => {
            setScreenStateMode('ideal');
            goHome();
          }}
        />
      ) : (
        <>
          <View style={styles.list}>
            {dayKeys.map((dateKey, idx) => {
              const dayLogs = logs.filter((l) => l.dateKey === dateKey);
              const takenCount = Math.min(totalSlotsPerDay, dayLogs.length);
              const isExpanded = expandedDateKey === dateKey;

              return (
                <View key={dateKey} style={styles.dayCard}>
                  <TouchableOpacity
                    style={styles.dayRow}
                    onPress={() => setExpandedDateKey(isExpanded ? null : dateKey)}
                    accessibilityRole="button"
                  >
                    <AppText variant="heading" bold style={{ minWidth: 84 }}>
                      {getDayLabel(dateKey, idx)}
                    </AppText>

                    <View style={styles.circlesRow}>
                      {Array.from({ length: totalSlotsPerDay }).map((_, cIdx) => {
                        const filled = cIdx < takenCount;
                        return (
                          <View
                            key={cIdx}
                            style={[styles.circle, filled && styles.circleFilled]}
                          >
                            {filled && (
                              <Ionicons name="checkmark" size={18} color={COLORS.textOnPrimary} />
                            )}
                          </View>
                        );
                      })}
                    </View>

                    <AppText variant="body" bold color={COLORS.textSecondary}>
                      {`${takenCount}/${totalSlotsPerDay}`}
                    </AppText>
                  </TouchableOpacity>

                  {isExpanded && dayLogs.length > 0 && (
                    <View style={styles.dayDetail}>
                      {dayLogs.map((log) => {
                        const med = medicines.find((m) => m.id === log.medicineId);
                        const medName = med
                          ? settings.language === 'ur'
                            ? med.urduName
                            : med.name
                          : log.medicineId;
                        return (
                          <View key={log.id} style={styles.detailRow}>
                            <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                            <AppText variant="body" style={{ flex: 1 }}>
                              {medName}
                            </AppText>
                            <AppText variant="caption" color={COLORS.textSecondary}>
                              {log.takenAtTime}
                            </AppText>
                          </View>
                        );
                      })}
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          <AppText variant="caption" color={COLORS.textSecondary} align="center">
            {t.pastDaysLegend}
          </AppText>
          <AppText variant="caption" color={COLORS.textMuted} align="center">
            {t.pastDaysEditHint}
          </AppText>
        </>
      )}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  list: {
    gap: SPACING.sm,
  },
  dayCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    minHeight: TOUCH_TARGET.minHeight,
    gap: SPACING.sm,
  },
  circlesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleFilled: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dayDetail: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    gap: 6,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
});
