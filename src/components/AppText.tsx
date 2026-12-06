import React from 'react';
import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import { COLORS, FONTS, TEXT_SCALE_MULTIPLIER } from '../theme/theme';
import { useApp } from '../store/AppContext';

interface AppTextProps extends TextProps {
  variant?: 'title' | 'heading' | 'body' | 'caption' | 'button';
  bold?: boolean;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center';
  children: React.ReactNode;
}

const BASE_SIZES: Record<NonNullable<AppTextProps['variant']>, number> = {
  title: 23,
  heading: 19,
  body: 16,
  caption: 14,
  button: 17,
};

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  bold = false,
  color = COLORS.textPrimary,
  align = 'auto',
  style,
  children,
  ...rest
}) => {
  const { settings } = useApp();
  const multiplier = TEXT_SCALE_MULTIPLIER[settings.textScale];
  const baseSize = BASE_SIZES[variant];
  const scaledSize = Math.round(baseSize * multiplier);

  const textContent = typeof children === 'string' ? children : '';
  const hasUrduChars = /[\u0600-\u06FF]/.test(textContent);
  const useNastaliq = hasUrduChars || settings.language === 'ur';

  const fontFamily = useNastaliq
    ? bold || variant === 'title' || variant === 'heading' || variant === 'button'
      ? FONTS.nastaliqBold
      : FONTS.nastaliqRegular
    : undefined;

  const lineHeight = useNastaliq
    ? Math.round(scaledSize * 2.2)
    : Math.round(scaledSize * 1.4);

  const computedStyle: TextStyle = {
    fontSize: scaledSize,
    lineHeight,
    color,
    textAlign: align,
    writingDirection: hasUrduChars ? 'rtl' : 'ltr',
    ...(fontFamily
      ? { fontFamily }
      : {
          fontWeight:
            bold || variant === 'title' || variant === 'heading' || variant === 'button'
              ? '700'
              : '400',
        }),
    ...(useNastaliq ? { paddingTop: 4, paddingBottom: 3 } : {}),
  };

  // Pad Urdu Nastaliq strings with hair/en spaces so Android StaticLayout never clips overhanging swashes
  const displayContent =
    useNastaliq && typeof children === 'string' && children.length > 0
      ? `\u2002${children}\u2002`
      : children;

  return (
    <Text
      textBreakStrategy="simple"
      style={[styles.base, computedStyle, style]}
      {...rest}
    >
      {displayContent}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    includeFontPadding: true,
  },
});
