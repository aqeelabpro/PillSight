import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SPACING, TOUCH_TARGET } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { AppText } from './AppText';

interface BottomBarProps {
  isHomeActive?: boolean;
}

export const BottomBar: React.FC<BottomBarProps> = ({ isHomeActive = false }) => {
  const { goHome, t, speakText, stopSpeaking, isSpeaking, screenSpeechText } = useApp();

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(screenSpeechText || t.appName);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={goHome}
        activeOpacity={0.8}
        style={[styles.tabBtn, isHomeActive && styles.tabBtnActive]}
        accessibilityRole="button"
        accessibilityLabel={t.navHome}
      >
        <View style={[styles.iconPill, isHomeActive && styles.iconPillActive]}>
          <Ionicons
            name={isHomeActive ? 'home' : 'home-outline'}
            size={24}
            color={isHomeActive ? COLORS.primary : COLORS.textPrimary}
          />
        </View>
        <AppText
          variant="button"
          bold
          color={isHomeActive ? COLORS.primary : COLORS.textPrimary}
        >
          {t.navHome}
        </AppText>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleListen}
        activeOpacity={0.8}
        style={[styles.tabBtn, isSpeaking && styles.listenBtnActive]}
        accessibilityRole="button"
        accessibilityLabel={t.navListen}
      >
        <View style={[styles.iconPill, isSpeaking && styles.iconPillSpeaking]}>
          <Ionicons
            name={isSpeaking ? 'volume-high' : 'volume-medium-outline'}
            size={24}
            color={isSpeaking ? COLORS.textOnPrimary : COLORS.primary}
          />
        </View>
        <AppText
          variant="button"
          bold
          color={isSpeaking ? COLORS.textOnPrimary : COLORS.primary}
        >
          {t.navListen}
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1.5,
    borderTopColor: COLORS.border,
    gap: SPACING.md,
  },
  tabBtn: {
    flex: 1,
    minHeight: TOUCH_TARGET.minHeight + 4,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm + 2,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  tabBtnActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  listenBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  iconPill: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceMuted,
  },
  iconPillActive: {
    backgroundColor: '#D1FAE5',
  },
  iconPillSpeaking: {
    backgroundColor: COLORS.primaryDark,
  },
});
