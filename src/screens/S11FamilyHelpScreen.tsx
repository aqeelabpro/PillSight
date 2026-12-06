import React, { useEffect } from 'react';
import { Linking, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';

export const S11FamilyHelpScreen: React.FC = () => {
  const {
    t,
    settings,
    lowStockMedicines,
    updateSettings,
    navigate,
    goBack,
    setScreenSpeechText,
  } = useApp();

  useEffect(() => {
    setScreenSpeechText(
      `${t.familyHelpTitle}. ${t.callPharmacistCard}. ${t.tellFamilyCard}`
    );
  }, [setScreenSpeechText, t]);

  const callNumber = (phone: string) => {
    Linking.openURL(`tel:${phone.replace(/\s+/g, '')}`).catch(() => {});
  };

  return (
    <ScreenLayout title={t.familyHelpTitle} onBack={goBack}>
      {/* Pharmacist Call Card */}
      <TouchableOpacity
        style={styles.contactCard}
        onPress={() => callNumber(settings.pharmacistContact.phone)}
        accessibilityRole="button"
      >
        <View style={[styles.iconCircle, { backgroundColor: COLORS.primaryLight }]}>
          <Ionicons name="call" size={28} color={COLORS.primary} />
        </View>
        <View style={styles.contactInfo}>
          <AppText variant="heading" bold>
            {t.callPharmacistCard}
          </AppText>
          <AppText variant="body" color={COLORS.textSecondary}>
            {`${settings.pharmacistContact.name} — \u202A${settings.pharmacistContact.phone}\u202C`}
          </AppText>
        </View>
      </TouchableOpacity>

      {/* Family Call Card */}
      <TouchableOpacity
        style={styles.contactCard}
        onPress={() => callNumber(settings.familyContact.phone)}
        accessibilityRole="button"
      >
        <View style={[styles.iconCircle, { backgroundColor: COLORS.successLight }]}>
          <Ionicons name="people" size={28} color={COLORS.success} />
        </View>
        <View style={styles.contactInfo}>
          <AppText variant="heading" bold>
            {t.tellFamilyCard}
          </AppText>
          <AppText variant="body" color={COLORS.textSecondary}>
            {`${settings.familyContact.name} — \u202A${settings.familyContact.phone}\u202C`}
          </AppText>
        </View>
      </TouchableOpacity>

      {/* Auto Alert Toggle */}
      <View style={styles.toggleCard}>
        <View style={styles.toggleRow}>
          <View style={{ flex: 1 }}>
            <AppText variant="body" bold>
              {t.autoAlertHeading}
            </AppText>
            <AppText variant="caption" color={COLORS.textSecondary}>
              {t.autoAlertDesc}
            </AppText>
          </View>
          <Switch
            value={settings.autoAlertFamily}
            onValueChange={(v) => updateSettings({ autoAlertFamily: v })}
            trackColor={{ false: COLORS.borderStrong, true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* Running Low shortcut */}
      <PrimaryButton
        label={`${t.runningLowLink} (${lowStockMedicines.length})`}
        onPress={() => navigate('S12')}
        variant="outline"
        icon="alert-circle-outline"
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
    gap: 2,
  },
  toggleCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
});
