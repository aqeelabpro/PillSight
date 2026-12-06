import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { Language } from '../types';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';

const LANGUAGES: { key: Language; label: string; nativeHint: string }[] = [
  { key: 'ur', label: 'اردو (نستعلیق)', nativeHint: 'پاکستانی اردو تحریر اور آواز' },
  { key: 'roman', label: 'Roman Urdu', nativeHint: 'Aasaan Roman Urdu alfaaz' },
  { key: 'en', label: 'English', nativeHint: 'English interface & voice' },
];

export const S00WalkthroughScreen: React.FC = () => {
  const { t, settings, updateSettings, navigate, speakText, isSpeaking, stopSpeaking } = useApp();
  // Step 0: Language Selection, Steps 1..3: Walkthrough slides
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  const slideContent = [
    {
      icon: 'camera-outline' as const,
      title: t.walkSlide1Title,
      subtitle: t.walkSlide1Sub,
      color: COLORS.primary,
      bg: COLORS.primaryLight,
    },
    {
      icon: 'volume-high-outline' as const,
      title: t.walkSlide2Title,
      subtitle: t.walkSlide2Sub,
      color: '#1D4ED8',
      bg: '#DBEAFE',
    },
    {
      icon: 'shield-checkmark-outline' as const,
      title: t.walkSlide3Title,
      subtitle: t.walkSlide3Sub,
      color: COLORS.success,
      bg: COLORS.successLight,
    },
  ];

  useEffect(() => {
    stopSpeaking();
  }, [step, stopSpeaking]);

  const finishWalkthrough = (goToSetup: boolean) => {
    stopSpeaking();
    updateSettings({ walkthroughCompleted: true });
    if (goToSetup && !settings.setupCompleted) {
      navigate('S03');
    } else {
      navigate('S04');
    }
  };

  const handleListenCurrent = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    if (step === 0) {
      speakText(`${t.walkLangTitle}. ${t.walkLangSub}`);
    } else {
      const s = slideContent[step - 1];
      speakText(`${s.title}. ${s.subtitle}`);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Bar: Listen + Skip */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={handleListenCurrent}
          style={styles.topPill}
          accessibilityRole="button"
          accessibilityLabel={t.navListen}
        >
          <Ionicons
            name={isSpeaking ? 'volume-high' : 'volume-medium-outline'}
            size={22}
            color={COLORS.primary}
          />
          <AppText variant="body" bold color={COLORS.primary}>
            {t.navListen}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => finishWalkthrough(false)}
          style={styles.topPill}
          accessibilityRole="button"
          accessibilityLabel={t.skip}
        >
          <AppText variant="body" bold color={COLORS.textSecondary}>
            {t.skip}
          </AppText>
          <Ionicons name="arrow-forward" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        {step === 0 ? (
          /* Step 0: Language Selection First */
          <View style={styles.card}>
            <View style={[styles.iconCircle, { backgroundColor: COLORS.primaryLight }]}>
              <Ionicons name="language-outline" size={44} color={COLORS.primary} />
            </View>
            <AppText variant="title" bold align="center">
              {t.walkLangTitle}
            </AppText>
            <AppText variant="body" color={COLORS.textSecondary} align="center">
              {t.walkLangSub}
            </AppText>

            <View style={styles.langList}>
              {LANGUAGES.map((lang) => {
                const active = settings.language === lang.key;
                return (
                  <TouchableOpacity
                    key={lang.key}
                    onPress={() => updateSettings({ language: lang.key })}
                    style={[styles.langCard, active && styles.langCardActive]}
                    accessibilityRole="button"
                  >
                    <View style={{ flex: 1 }}>
                      <AppText
                        variant="heading"
                        bold
                        color={active ? COLORS.primary : COLORS.textPrimary}
                      >
                        {lang.label}
                      </AppText>
                      <AppText variant="caption" color={COLORS.textSecondary}>
                        {lang.nativeHint}
                      </AppText>
                    </View>
                    <Ionicons
                      name={active ? 'checkmark-circle' : 'ellipse-outline'}
                      size={28}
                      color={active ? COLORS.primary : COLORS.borderStrong}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ) : (
          /* Steps 1-3: Visual Walkthrough Slides */
          <View style={styles.card}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: slideContent[step - 1].bg },
              ]}
            >
              <Ionicons
                name={slideContent[step - 1].icon}
                size={48}
                color={slideContent[step - 1].color}
              />
            </View>
            <AppText variant="title" bold align="center">
              {slideContent[step - 1].title}
            </AppText>
            <AppText variant="body" color={COLORS.textSecondary} align="center">
              {slideContent[step - 1].subtitle}
            </AppText>
          </View>
        )}

        {/* Progress Dots */}
        <View style={styles.dotsRow}>
          {[0, 1, 2, 3].map((idx) => (
            <View
              key={idx}
              style={[styles.dot, step === idx && styles.dotActive]}
            />
          ))}
        </View>
      </View>

      {/* Bottom Action */}
      <View style={styles.footer}>
        {step < 3 ? (
          <PrimaryButton
            label={t.next}
            onPress={() => setStep((s) => (s + 1) as 0 | 1 | 2 | 3)}
          />
        ) : (
          <PrimaryButton
            label={t.walkStartBtn}
            onPress={() => finishWalkthrough(true)}
            icon="checkmark-circle-outline"
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  topPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 46,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  body: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
    gap: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.md,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langList: {
    width: '100%',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  langCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    padding: SPACING.md,
    minHeight: TOUCH_TARGET.minHeight,
    gap: SPACING.sm,
  },
  langCardActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.borderStrong,
  },
  dotActive: {
    width: 28,
    backgroundColor: COLORS.primary,
  },
  footer: {
    padding: SPACING.md,
  },
});
