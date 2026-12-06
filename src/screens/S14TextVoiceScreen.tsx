import React, { useEffect, useState } from 'react';
import { StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { Language, TextScale } from '../types';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';

const SCALES: { key: TextScale; labelKey: 'textSizeSmall' | 'textSizeMedium' | 'textSizeLarge' | 'textSizeXLarge' }[] = [
  { key: 'small', labelKey: 'textSizeSmall' },
  { key: 'medium', labelKey: 'textSizeMedium' },
  { key: 'large', labelKey: 'textSizeLarge' },
  { key: 'xlarge', labelKey: 'textSizeXLarge' },
];

const LANGUAGES: { key: Language; label: string }[] = [
  { key: 'ur', label: 'اردو (نستعلیق)' },
  { key: 'roman', label: 'Roman Urdu' },
  { key: 'en', label: 'English' },
];

export const S14TextVoiceScreen: React.FC = () => {
  const { t, settings, updateSettings, goBack, setScreenSpeechText } = useApp();
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setScreenSpeechText(`${t.textVoiceTitle}. ${t.textSizeLabel}. ${t.languageLabel}. ${t.voiceLabel}`);
  }, [setScreenSpeechText, t]);

  const handleSave = () => {
    setSavedBanner(true);
    setTimeout(() => {
      setSavedBanner(false);
      goBack();
    }, 850);
  };

  return (
    <ScreenLayout title={t.textVoiceTitle} onBack={goBack}>
      {/* Text Size */}
      <View style={styles.card}>
        <AppText variant="heading" bold>
          {t.textSizeLabel}
        </AppText>
        <View style={styles.scaleGrid}>
          {SCALES.map((s) => {
            const active = settings.textScale === s.key;
            return (
              <TouchableOpacity
                key={s.key}
                onPress={() => updateSettings({ textScale: s.key })}
                style={[styles.choiceBtn, active && styles.choiceBtnActive]}
                accessibilityRole="button"
              >
                <AppText
                  variant="body"
                  bold
                  color={active ? COLORS.textOnPrimary : COLORS.textPrimary}
                >
                  {t[s.labelKey]}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Live Preview */}
        <View style={styles.previewBox}>
          <AppText variant="body" bold>
            {settings.language === 'ur'
              ? 'پیناڈول 500mg — صبح 8:00 — 1 گولی'
              : 'Panadol 500mg — Subah 8:00 — 1 goli'}
          </AppText>
        </View>
      </View>

      {/* Language */}
      <View style={styles.card}>
        <AppText variant="heading" bold>
          {t.languageLabel}
        </AppText>
        <View style={styles.langRow}>
          {LANGUAGES.map((lang) => {
            const active = settings.language === lang.key;
            return (
              <TouchableOpacity
                key={lang.key}
                onPress={() => updateSettings({ language: lang.key })}
                style={[styles.choiceBtn, active && styles.choiceBtnActive]}
                accessibilityRole="button"
              >
                <AppText
                  variant="body"
                  bold
                  color={active ? COLORS.textOnPrimary : COLORS.textPrimary}
                  align="center"
                >
                  {lang.label}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Voice */}
      <View style={styles.card}>
        <AppText variant="heading" bold>
          {t.voiceLabel}
        </AppText>
        <View style={styles.voiceRow}>
          <AppText variant="body" style={{ flex: 1 }}>
            {t.autoSpeakToggle}
          </AppText>
          <Switch
            value={settings.autoSpeak}
            onValueChange={(v) => updateSettings({ autoSpeak: v })}
            trackColor={{ false: COLORS.borderStrong, true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {savedBanner ? (
        <View style={styles.savedBanner}>
          <Ionicons name="checkmark-circle" size={26} color={COLORS.success} />
          <AppText variant="heading" bold color={COLORS.success}>
            {t.savedMessage}
          </AppText>
        </View>
      ) : null}

      <PrimaryButton label={t.save} onPress={handleSave} icon="checkmark" />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  scaleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  langRow: {
    gap: SPACING.sm,
  },
  choiceBtn: {
    minHeight: TOUCH_TARGET.minHeight,
    minWidth: '47%',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  choiceBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  previewBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    alignItems: 'center',
  },
  voiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.successLight,
    borderRadius: RADII.md,
    borderWidth: 2,
    borderColor: COLORS.success,
    padding: SPACING.md,
  },
});
