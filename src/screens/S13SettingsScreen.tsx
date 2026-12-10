import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Switch, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { ScreenStateMode } from '../types';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';

export const S13SettingsScreen: React.FC = () => {
  const {
    t,
    settings,
    updateSettings,
    navigate,
    goBack,
    screenStateMode,
    setScreenStateMode,
    resetDemoData,
    setScreenSpeechText,
  } = useApp();

  const [editTarget, setEditTarget] = useState<'family' | 'pharmacist' | null>(null);
  const [phoneDraft, setPhoneDraft] = useState('');
  const [showAbout, setShowAbout] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setScreenSpeechText(
      `${t.settingsTitle}. ${t.textAndVoiceRow}. ${t.familyNumberRow}. ${t.pharmacistNumberRow}. ${t.pinRow}`
    );
  }, [setScreenSpeechText, t]);

  const openPhoneEditor = (target: 'family' | 'pharmacist') => {
    setEditTarget(target);
    setPhoneDraft(
      target === 'family' ? settings.familyContact.phone : settings.pharmacistContact.phone
    );
  };

  const savePhone = () => {
    if (!editTarget) return;
    if (editTarget === 'family') {
      updateSettings({ familyContact: { ...settings.familyContact, phone: phoneDraft } });
    } else {
      updateSettings({
        pharmacistContact: { ...settings.pharmacistContact, phone: phoneDraft },
      });
    }
    setEditTarget(null);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2000);
  };

  const stateOptions: { key: ScreenStateMode; label: string }[] = [
    { key: 'ideal', label: t.stateIdeal },
    { key: 'empty', label: t.stateEmpty },
    { key: 'loading', label: t.stateLoading },
    { key: 'error', label: t.stateError },
  ];

  return (
    <ScreenLayout title={t.settingsTitle} onBack={goBack}>
      {savedBanner ? (
        <View style={styles.savedBanner}>
          <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
          <AppText variant="body" bold color={COLORS.success}>
            {t.savedMessage}
          </AppText>
        </View>
      ) : null}

      {/* Text & Voice -> S-14 */}
      <TouchableOpacity
        style={styles.rowCard}
        onPress={() => navigate('S14')}
        accessibilityRole="button"
      >
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.textAndVoiceRow}
          </AppText>
          <AppText variant="caption" color={COLORS.textSecondary}>
            {t.textAndVoiceSub}
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={24} color={COLORS.textMuted} />
      </TouchableOpacity>

      {/* Family Number */}
      <TouchableOpacity
        style={styles.rowCard}
        onPress={() => openPhoneEditor('family')}
        accessibilityRole="button"
      >
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.familyNumberRow}
          </AppText>
          <AppText variant="body" color={COLORS.textSecondary}>
            {`${settings.familyContact.name} — ${settings.familyContact.phone}`}
          </AppText>
        </View>
        <Ionicons name="create-outline" size={22} color={COLORS.primary} />
      </TouchableOpacity>

      {/* Pharmacist Number */}
      <TouchableOpacity
        style={styles.rowCard}
        onPress={() => openPhoneEditor('pharmacist')}
        accessibilityRole="button"
      >
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.pharmacistNumberRow}
          </AppText>
          <AppText variant="body" color={COLORS.textSecondary}>
            {`${settings.pharmacistContact.name} — ${settings.pharmacistContact.phone}`}
          </AppText>
        </View>
        <Ionicons name="create-outline" size={22} color={COLORS.primary} />
      </TouchableOpacity>

      {/* PIN Toggle */}
      <View style={styles.rowCard}>
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.pinRow}
          </AppText>
          <AppText variant="caption" color={COLORS.textSecondary}>
            {settings.pinEnabled ? `${t.pinOn} (1234)` : t.pinOff}
          </AppText>
        </View>
        <Switch
          value={settings.pinEnabled}
          onValueChange={(v) => updateSettings({ pinEnabled: v })}
          trackColor={{ false: COLORS.borderStrong, true: COLORS.primary }}
          thumbColor="#FFFFFF"
        />
      </View>

      {/* Running Low -> S-12 */}
      <TouchableOpacity
        style={styles.rowCard}
        onPress={() => navigate('S12')}
        accessibilityRole="button"
      >
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.runningLowTitle}
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={24} color={COLORS.textMuted} />
      </TouchableOpacity>

      {/* Assisted Setup -> S-03 */}
      <TouchableOpacity
        style={styles.rowCard}
        onPress={() => navigate('S03')}
        accessibilityRole="button"
      >
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.setupTitle}
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={24} color={COLORS.textMuted} />
      </TouchableOpacity>

      {/* About App */}
      <TouchableOpacity
        style={styles.rowCard}
        onPress={() => setShowAbout((v) => !v)}
        accessibilityRole="button"
      >
        <View style={styles.rowText}>
          <AppText variant="heading" bold>
            {t.aboutRow}
          </AppText>
          {showAbout ? (
            <AppText variant="body" color={COLORS.textSecondary}>
              {t.aboutDesc}
            </AppText>
          ) : null}
        </View>
        <Ionicons
          name={showAbout ? 'chevron-up' : 'information-circle-outline'}
          size={24}
          color={COLORS.textMuted}
        />
      </TouchableOpacity>

      {/* Screen States & Demo Controls (P3 Table 8 verification) */}
      <View style={styles.demoCard}>
        <AppText variant="body" bold color={COLORS.textSecondary}>
          {t.demoSectionTitle}
        </AppText>
        <AppText variant="caption" color={COLORS.textMuted}>
          {t.demoStateLabel}
        </AppText>
        <View style={styles.stateChips}>
          {stateOptions.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              onPress={() => setScreenStateMode(opt.key)}
              style={[styles.stateChip, screenStateMode === opt.key && styles.stateChipActive]}
            >
              <AppText
                variant="caption"
                bold
                color={screenStateMode === opt.key ? COLORS.textOnPrimary : COLORS.textPrimary}
              >
                {opt.label}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
        <PrimaryButton label={t.resetDemoBtn} onPress={resetDemoData} variant="outline" />
      </View>

      {/* Phone Edit Modal */}
      <Modal visible={editTarget !== null} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <AppText variant="heading" bold>
              {editTarget === 'family' ? t.familyNumberRow : t.pharmacistNumberRow}
            </AppText>
            <TextInput
              value={phoneDraft}
              onChangeText={setPhoneDraft}
              keyboardType="phone-pad"
              style={styles.input}
            />
            <PrimaryButton label={t.save} onPress={savePhone} />
            <PrimaryButton
              label={t.cancel}
              onPress={() => setEditTarget(null)}
              variant="outline"
            />
          </View>
        </View>
      </Modal>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.successLight,
    borderRadius: RADII.md,
    borderWidth: 2,
    borderColor: COLORS.success,
    padding: SPACING.sm,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    minHeight: TOUCH_TARGET.minHeight,
    gap: SPACING.sm,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  demoCard: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    padding: SPACING.md,
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  stateChips: {
    flexDirection: 'row',
    gap: SPACING.xs,
    flexWrap: 'wrap',
  },
  stateChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surface,
  },
  stateChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  input: {
    minHeight: TOUCH_TARGET.minHeight,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    fontSize: 18,
    color: COLORS.textPrimary,
  },
});
