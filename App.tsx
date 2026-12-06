import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  NotoNastaliqUrdu_400Regular,
  NotoNastaliqUrdu_500Medium,
  NotoNastaliqUrdu_600SemiBold,
  NotoNastaliqUrdu_700Bold,
} from '@expo-google-fonts/noto-nastaliq-urdu';

import { COLORS } from './src/theme/theme';
import { AppProvider, useApp } from './src/store/AppContext';
import { S00WalkthroughScreen } from './src/screens/S00WalkthroughScreen';
import { S01SplashScreen } from './src/screens/S01SplashScreen';
import { S02PinUnlockScreen } from './src/screens/S02PinUnlockScreen';
import { S03AssistedSetupScreen } from './src/screens/S03AssistedSetupScreen';
import { S04HomeScreen } from './src/screens/S04HomeScreen';
import { S05TakeNowScreen } from './src/screens/S05TakeNowScreen';
import { S06DoseConfirmationScreen } from './src/screens/S06DoseConfirmationScreen';
import { S07MyMedicinesScreen } from './src/screens/S07MyMedicinesScreen';
import { S08MedicineDetailScreen } from './src/screens/S08MedicineDetailScreen';
import { S09AddEditMedicineScreen } from './src/screens/S09AddEditMedicineScreen';
import { S10PastDaysScreen } from './src/screens/S10PastDaysScreen';
import { S11FamilyHelpScreen } from './src/screens/S11FamilyHelpScreen';
import { S12RunningLowScreen } from './src/screens/S12RunningLowScreen';
import { S13SettingsScreen } from './src/screens/S13SettingsScreen';
import { S14TextVoiceScreen } from './src/screens/S14TextVoiceScreen';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case 'S00':
      return <S00WalkthroughScreen />;
    case 'S01':
      return <S01SplashScreen />;
    case 'S02':
      return <S02PinUnlockScreen />;
    case 'S03':
      return <S03AssistedSetupScreen />;
    case 'S04':
      return <S04HomeScreen />;
    case 'S05':
      return <S05TakeNowScreen />;
    case 'S06':
      return <S06DoseConfirmationScreen />;
    case 'S07':
      return <S07MyMedicinesScreen />;
    case 'S08':
      return <S08MedicineDetailScreen />;
    case 'S09':
      return <S09AddEditMedicineScreen />;
    case 'S10':
      return <S10PastDaysScreen />;
    case 'S11':
      return <S11FamilyHelpScreen />;
    case 'S12':
      return <S12RunningLowScreen />;
    case 'S13':
      return <S13SettingsScreen />;
    case 'S14':
      return <S14TextVoiceScreen />;
    default:
      return <S04HomeScreen />;
  }
};

export default function App() {
  const [fontsLoaded] = useFonts({
    NotoNastaliqUrdu_400Regular,
    NotoNastaliqUrdu_500Medium,
    NotoNastaliqUrdu_600SemiBold,
    NotoNastaliqUrdu_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <ScreenRouter />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});
