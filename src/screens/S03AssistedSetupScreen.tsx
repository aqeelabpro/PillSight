import React, { useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { StripPreset, TimeOfDay } from '../types';
import { ScreenLayout } from '../components/ScreenLayout';
import { AppText } from '../components/AppText';
import { MedicinePhoto } from '../components/MedicinePhoto';
import { PillQuantity } from '../components/PillQuantity';
import { PrimaryButton } from '../components/PrimaryButton';

const PRESETS: StripPreset[] = [
  'panadol_silver_white',
  'glucophage_blue_oval',
  'tenormin_amber_round',
  'calcium_green_capsule',
];

export const S03AssistedSetupScreen: React.FC = () => {
  const {
    t,
    settings,
    updateSettings,
    addMedicine,
    goBack,
    goHome,
    setScreenSpeechText,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [photoUri, setPhotoUri] = useState<string | undefined>(undefined);
  const [stripPreset, setStripPreset] = useState<StripPreset>('panadol_silver_white');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('morning');
  const [pillCount, setPillCount] = useState(1);
  const [familyPhone, setFamilyPhone] = useState(settings.familyContact.phone);
  const [pharmacistPhone, setPharmacistPhone] = useState(settings.pharmacistContact.phone);

  useEffect(() => {
    const heading =
      step === 1
        ? t.setupPhotoHeading
        : step === 2
        ? t.step2When
        : t.setupContactsHeading;
    setScreenSpeechText(`${t.setupTitle}. ${t.setupStep} ${step}. ${heading}`);
  }, [step, setScreenSpeechText, t]);

  const pickCamera = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(t.permissionDeniedTitle, t.permissionDeniedBody, [
        { text: t.cancel, style: 'cancel' },
        { text: t.openPhoneSettingsBtn, onPress: () => Linking.openSettings() },
      ]);
      return;
    }
    const res = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });
    if (!res.canceled && res.assets[0]) {
      setPhotoUri(res.assets[0].uri);
    }
  };

  const pickGallery = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(t.permissionDeniedTitle, t.permissionDeniedBody, [
        { text: t.cancel, style: 'cancel' },
        { text: t.openPhoneSettingsBtn, onPress: () => Linking.openSettings() },
      ]);
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.7,
    });
    if (!res.canceled && res.assets[0]) {
      setPhotoUri(res.assets[0].uri);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      const timeMap: Record<TimeOfDay, string> = {
        morning: '08:00',
        afternoon: '14:00',
        night: '21:00',
      };
      const autoLabelEn = `${timeOfDay.charAt(0).toUpperCase() + timeOfDay.slice(1)} Medicine`;
      const autoLabelUr =
        timeOfDay === 'morning'
          ? 'صبح کی دوا'
          : timeOfDay === 'afternoon'
          ? 'دوپہر کی دوا'
          : 'رات کی دوا';

      addMedicine({
        name: autoLabelEn,
        urduName: autoLabelUr,
        photoUri,
        stripPreset,
        slots: [
          {
            id: `slot-${Date.now()}`,
            timeOfDay,
            timeLabel: timeMap[timeOfDay],
            pillCount,
          },
        ],
        remainingPills: 14,
        lowStockThreshold: 5,
      });
      updateSettings({
        setupCompleted: true,
        familyContact: { ...settings.familyContact, phone: familyPhone },
        pharmacistContact: { ...settings.pharmacistContact, phone: pharmacistPhone },
      });
      goHome();
    }
  };

  const handleBack = () => {
    if (step === 3) setStep(2);
    else if (step === 2) setStep(1);
    else goBack();
  };

  return (
    <ScreenLayout title={t.setupTitle} onBack={handleBack}>
      <View style={styles.stepBadge}>
        <AppText variant="body" bold color={COLORS.primary}>
          {`${t.setupStep} ${step} / 3`}
        </AppText>
      </View>

      {step === 1 && (
        <View style={styles.card}>
          <AppText variant="heading" bold>
            {t.setupPhotoHeading}
          </AppText>
          <AppText variant="body" color={COLORS.textSecondary}>
            {t.setupPhotoHint}
          </AppText>

          <View style={styles.photoCenter}>
            <MedicinePhoto photoUri={photoUri} stripPreset={stripPreset} size="large" />
          </View>

          <PrimaryButton
            label={t.takePhotoBtn}
            onPress={pickCamera}
            icon="camera"
          />
          <PrimaryButton
            label={t.pickGalleryBtn}
            onPress={pickGallery}
            variant="outline"
            icon="images-outline"
          />

          <AppText variant="caption" color={COLORS.textSecondary} bold>
            {t.setupChoosePreset}
          </AppText>
          <View style={styles.presetRow}>
            {PRESETS.map((p) => (
              <TouchableOpacity
                key={p}
                onPress={() => {
                  setPhotoUri(undefined);
                  setStripPreset(p);
                }}
                style={[styles.presetItem, stripPreset === p && styles.presetActive]}
              >
                <MedicinePhoto stripPreset={p} size="small" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {step === 2 && (
        <View style={styles.card}>
          <View style={styles.photoCenter}>
            <MedicinePhoto photoUri={photoUri} stripPreset={stripPreset} size="medium" />
          </View>

          <AppText variant="heading" bold>
            {t.step2When}
          </AppText>
          <View style={styles.chipsRow}>
            {(['morning', 'afternoon', 'night'] as TimeOfDay[]).map((tod) => (
              <TouchableOpacity
                key={tod}
                onPress={() => setTimeOfDay(tod)}
                style={[styles.chip, timeOfDay === tod && styles.chipActive]}
              >
                <AppText
                  variant="body"
                  bold
                  color={timeOfDay === tod ? COLORS.textOnPrimary : COLORS.textPrimary}
                >
                  {t[tod]}
                </AppText>
              </TouchableOpacity>
            ))}
          </View>

          <AppText variant="heading" bold>
            {t.step3HowMany}
          </AppText>
          <View style={styles.stepperRow}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setPillCount((c) => Math.max(1, c - 1))}
            >
              <AppText variant="title" bold>-</AppText>
            </TouchableOpacity>
            <PillQuantity count={pillCount} />
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setPillCount((c) => Math.min(6, c + 1))}
            >
              <AppText variant="title" bold>+</AppText>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {step === 3 && (
        <View style={styles.card}>
          <AppText variant="heading" bold>
            {t.setupContactsHeading}
          </AppText>

          <AppText variant="body" bold>
            {t.familyNumberRow}
          </AppText>
          <TextInput
            value={familyPhone}
            onChangeText={setFamilyPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <AppText variant="body" bold>
            {t.pharmacistNumberRow}
          </AppText>
          <TextInput
            value={pharmacistPhone}
            onChangeText={setPharmacistPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>
      )}

      <PrimaryButton
        label={step === 3 ? t.setupFinish : t.next}
        onPress={handleNext}
      />
      <PrimaryButton
        label={t.skip}
        onPress={() => {
          updateSettings({ setupCompleted: true });
          goHome();
        }}
        variant="outline"
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  stepBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  photoCenter: {
    alignItems: 'center',
    marginVertical: SPACING.xs,
  },
  presetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  presetItem: {
    borderRadius: RADII.md,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 2,
  },
  presetActive: {
    borderColor: COLORS.primary,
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
  chipsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  chip: {
    flex: 1,
    minHeight: TOUCH_TARGET.minHeight,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  stepBtn: {
    width: 56,
    height: 56,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
