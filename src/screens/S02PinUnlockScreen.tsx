import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { AppText } from '../components/AppText';
import { HeaderBar } from '../components/HeaderBar';
import { PrimaryButton } from '../components/PrimaryButton';

export const S02PinUnlockScreen: React.FC = () => {
  const { settings, navigate, t } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleDigit = (d: string) => {
    if (pin.length >= 4) return;
    setError(false);
    const next = pin + d;
    setPin(next);
  };

  const handleBackspace = () => {
    setError(false);
    setPin((p) => p.slice(0, -1));
  };

  const handleUnlock = () => {
    if (pin === settings.pinCode) {
      setError(false);
      navigate(settings.setupCompleted ? 'S04' : 'S03');
    } else {
      setError(true);
      setPin('');
    }
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <HeaderBar title={t.pinTitle} />
      <View style={styles.body}>
        <AppText variant="heading" bold align="center">
          {t.pinPrompt}
        </AppText>

        {/* 4 PIN dots */}
        <View style={styles.dotsRow}>
          {[0, 1, 2, 3].map((idx) => (
            <View
              key={idx}
              style={[
                styles.pinDot,
                idx < pin.length && styles.pinDotFilled,
                error && styles.pinDotError,
              ]}
            />
          ))}
        </View>

        {error ? (
          <AppText variant="body" bold color={COLORS.danger} align="center">
            {t.pinWrongError}
          </AppText>
        ) : null}

        {/* Numeric Keypad */}
        <View style={styles.keypad}>
          {digits.map((d) => (
            <TouchableOpacity
              key={d}
              style={styles.keyBtn}
              onPress={() => handleDigit(d)}
              accessibilityRole="button"
              accessibilityLabel={d}
            >
              <AppText variant="title" bold>
                {d}
              </AppText>
            </TouchableOpacity>
          ))}
          <View style={styles.keyPlaceholder} />
          <TouchableOpacity
            style={styles.keyBtn}
            onPress={() => handleDigit('0')}
            accessibilityRole="button"
            accessibilityLabel="0"
          >
            <AppText variant="title" bold>
              0
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.keyBtn}
            onPress={handleBackspace}
            accessibilityRole="button"
            accessibilityLabel="Backspace"
          >
            <Ionicons name="backspace-outline" size={26} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label={t.pinUnlockBtn}
            onPress={handleUnlock}
            disabled={pin.length < 4}
          />
          <PrimaryButton
            label={t.pinForgot}
            onPress={() => navigate('S11')}
            variant="outline"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  body: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
    gap: SPACING.md,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
    marginVertical: SPACING.xs,
  },
  pinDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surface,
  },
  pinDotFilled: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pinDotError: {
    borderColor: COLORS.danger,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
    maxWidth: 280,
    alignSelf: 'center',
  },
  keyBtn: {
    width: 78,
    height: 60,
    borderRadius: RADII.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyPlaceholder: {
    width: 78,
    height: 60,
  },
  actions: {
    gap: TOUCH_TARGET.gap,
    marginTop: SPACING.sm,
  },
});
