import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Ellipse, Line, Rect } from 'react-native-svg';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { AppText } from '../components/AppText';

export const S01SplashScreen: React.FC = () => {
  const { isHydrated, settings, navigate } = useApp();

  useEffect(() => {
    if (!isHydrated) return;
    const timer = setTimeout(() => {
      if (settings.pinEnabled) {
        navigate('S02');
      } else if (!settings.walkthroughCompleted) {
        navigate('S00');
      } else if (!settings.setupCompleted) {
        navigate('S03');
      } else {
        navigate('S04');
      }
    }, 1100);
    return () => clearTimeout(timer);
  }, [isHydrated, navigate, settings.pinEnabled, settings.walkthroughCompleted, settings.setupCompleted]);

  const { t } = useApp();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <Svg width={92} height={92} viewBox="0 0 92 92">
            <Rect x="8" y="8" width="76" height="76" rx="20" fill={COLORS.primary} />
            <Ellipse cx="46" cy="46" rx="26" ry="15" fill="#FFFFFF" transform="rotate(-30 46 46)" />
            <Line x1="39" y1="33" x2="53" y2="59" stroke={COLORS.primary} strokeWidth="3.5" />
            <Circle cx="70" cy="24" r="6" fill="#A7F3D0" />
          </Svg>
        </View>
        <AppText variant="title" bold color={COLORS.primary} align="center">
          {t.appName}
        </AppText>
        <AppText variant="heading" color={COLORS.textSecondary} align="center">
          {t.tagline}
        </AppText>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
    gap: SPACING.sm,
    padding: SPACING.xl,
  },
  logoBox: {
    borderRadius: RADII.lg,
    marginBottom: SPACING.sm,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: SPACING.lg,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.borderStrong,
  },
  dotActive: {
    backgroundColor: COLORS.primary,
  },
});
