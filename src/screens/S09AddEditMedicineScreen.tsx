import React, { useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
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

const DEFAULT_TIMES: Record<TimeOfDay, string> = {
  morning: '08:00',
  afternoon: '14:00',
  night: '21:00',
};

const AUTO_LABELS_UR: Record<TimeOfDay, string> = {
  morning: 'صبح کی دوا',
  afternoon: 'دوپہر کی دوا',
  night: 'رات کی دوا',
};

const AUTO_LABELS_EN: Record<TimeOfDay, string> = {
  morning: 'Morning Medicine',
  afternoon: 'Afternoon Medicine',
  night: 'Night Medicine',
};

export const S09AddEditMedicineScreen: React.FC = () => {
  const {
    t,
    medicines,
    editingMedicineId,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    goBack,
    navigate,
    setScreenSpeechText,
  } = useApp();

  const existing = editingMedicineId
    ? medicines.find((m) => m.id === editingMedicineId)
    : undefined;

  const [photoUri, setPhotoUri] = useState<string | undefined>(existing?.photoUri);
  const [stripPreset, setStripPreset] = useState<StripPreset>(
    existing?.stripPreset ?? 'panadol_silver_white'
  );
  const [selectedTimes, setSelectedTimes] = useState<TimeOfDay[]>(
    existing ? existing.slots.map((s) => s.timeOfDay) : ['morning']
  );
  const [pillCount, setPillCount] = useState<number>(
    existing?.slots[0]?.pillCount ?? 1
  );
  const [remainingPills, setRemainingPills] = useState<number>(
    existing?.remainingPills ?? 14
  );
  const [savedBanner, setSavedBanner] = useState(false);

  const title = existing ? t.editMedTitle : t.addMedTitle;

  useEffect(() => {
    setScreenSpeechText(`${title}. ${t.step1Photo}. ${t.step2When}. ${t.step3HowMany}`);
  }, [setScreenSpeechText, t.step1Photo, t.step2When, t.step3HowMany, title]);

  const toggleTime = (tod: TimeOfDay) => {
    setSelectedTimes((prev) => {
      if (prev.includes(tod)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== tod);
      }
      return [...prev, tod];
    });
  };

  const handleCamera = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(t.permissionDeniedTitle, t.permissionDeniedBody, [
        { text: t.cancel, style: 'cancel' },
        { text: t.openPhoneSettingsBtn, onPress: () => Linking.openSettings() },
      ]);
      return;
    }
    const res = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.7 });
    if (!res.canceled && res.assets[0]) setPhotoUri(res.assets[0].uri);
  };

  const handleGallery = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(t.permissionDeniedTitle, t.permissionDeniedBody, [
        { text: t.cancel, style: 'cancel' },
        { text: t.openPhoneSettingsBtn, onPress: () => Linking.openSettings() },
      ]);
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.7 });
    if (!res.canceled && res.assets[0]) setPhotoUri(res.assets[0].uri);
  };

  const handleSave = () => {
    const slots = selectedTimes.map((tod, idx) => ({
      id: existing?.slots[idx]?.id ?? `slot-${Date.now()}-${tod}`,
      timeOfDay: tod,
      timeLabel: DEFAULT_TIMES[tod],
      pillCount,
    }));

    const primaryTime = selectedTimes[0] ?? 'morning';

    if (existing) {
      updateMedicine({
        ...existing,
        photoUri,
        stripPreset,
        slots,
        remainingPills,
      });
    } else {
      addMedicine({
        name: AUTO_LABELS_EN[primaryTime],
        urduName: AUTO_LABELS_UR[primaryTime],
        photoUri,
        stripPreset,
        slots,
        remainingPills,
        lowStockThreshold: 5,
      });
    }

    setSavedBanner(true);
    setTimeout(() => {
      setSavedBanner(false);
      navigate('S07');
    }, 850);
  };

  const handleDelete = () => {
    if (!existing) return;
    Alert.alert(t.deleteConfirmTitle, t.deleteConfirmBody, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.deleteMedBtn,
        style: 'destructive',
        onPress: () => {
          deleteMedicine(existing.id);
          navigate('S07');
        },
      },
    ]);
  };

  return (
    <ScreenLayout title={title} onBack={goBack}>
      {/* 1. Photo-first identification — NO medicine name typing required */}
      <View style={styles.card}>
        <AppText variant="heading" bold>
          {t.step1Photo}
        </AppText>
        <View style={styles.photoRow}>
          <MedicinePhoto photoUri={photoUri} stripPreset={stripPreset} size="medium" />
          <View style={styles.photoBtns}>
            <PrimaryButton label={t.takePhotoBtn} onPress={handleCamera} icon="camera" />
            <PrimaryButton
              label={t.pickGalleryBtn}
              onPress={handleGallery}
              variant="outline"
              icon="images-outline"
            />
          </View>
        </View>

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

      {/* 2. When to take */}
      <View style={styles.card}>
        <AppText variant="heading" bold>
          {t.step2When}
        </AppText>
        <View style={styles.chipsRow}>
          {(['morning', 'afternoon', 'night'] as TimeOfDay[]).map((tod) => {
            const active = selectedTimes.includes(tod);
            return (
              <TouchableOpacity
                key={tod}
                onPress={() => toggleTime(tod)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <AppText
                  variant="body"
                  bold
                  color={active ? COLORS.textOnPrimary : COLORS.textPrimary}
                >
                  {t[tod]}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* 3. How many pills */}
      <View style={styles.card}>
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

      {/* 4. Stock */}
      <View style={styles.card}>
        <AppText variant="heading" bold>
          {t.step4Stock}
        </AppText>
        <View style={styles.stepperRow}>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => setRemainingPills((c) => Math.max(0, c - 2))}
          >
            <AppText variant="title" bold>-2</AppText>
          </TouchableOpacity>
          <AppText variant="heading" bold>
            {`${remainingPills} ${t.pillPlural}`}
          </AppText>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => setRemainingPills((c) => c + 2)}
          >
            <AppText variant="title" bold>+2</AppText>
          </TouchableOpacity>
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

      <View style={styles.actions}>
        <PrimaryButton label={t.save} onPress={handleSave} icon="checkmark" />
        <PrimaryButton label={t.cancel} onPress={goBack} variant="outline" />
        {existing && (
          <PrimaryButton label={t.deleteMedBtn} onPress={handleDelete} variant="danger" />
        )}
      </View>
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
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  photoBtns: {
    flex: 1,
    gap: SPACING.sm,
  },
  presetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    marginVertical: SPACING.xs,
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
  },
  stepBtn: {
    width: 60,
    height: 54,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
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
  actions: {
    gap: SPACING.sm,
  },
});
