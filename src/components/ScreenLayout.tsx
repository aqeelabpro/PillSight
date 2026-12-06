import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../theme/theme';
import { HeaderBar } from './HeaderBar';
import { BottomBar } from './BottomBar';

interface ScreenLayoutProps {
  title: string;
  onBack?: () => void;
  rightText?: string;
  showBottomBar?: boolean;
  isHomeActive?: boolean;
  scrollable?: boolean;
  children: React.ReactNode;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  title,
  onBack,
  rightText,
  showBottomBar = true,
  isHomeActive = false,
  scrollable = true,
  children,
}) => {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <HeaderBar title={title} onBack={onBack} rightText={rightText} />
      {scrollable ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.scroll, styles.content]}>{children}</View>
      )}
      {showBottomBar && <BottomBar isHomeActive={isHomeActive} />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xl,
  },
});
