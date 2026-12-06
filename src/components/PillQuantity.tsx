import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Ellipse, Line } from 'react-native-svg';
import { COLORS, SPACING } from '../theme/theme';
import { useApp } from '../store/AppContext';
import { AppText } from './AppText';

interface PillQuantityProps {
  count: number;
  large?: boolean;
}

export const PillQuantity: React.FC<PillQuantityProps> = ({ count, large = false }) => {
  const { t } = useApp();
  const displayCount = Math.max(1, Math.min(6, count));
  const label = count === 1 ? t.pillSingular : t.pillPlural;

  return (
    <View style={styles.row}>
      <View style={styles.pillsGroup}>
        {Array.from({ length: displayCount }).map((_, idx) => (
          <Svg
            key={idx}
            width={large ? 32 : 24}
            height={large ? 20 : 16}
            viewBox="0 0 32 20"
            style={styles.pillSvg}
          >
            <Ellipse
              cx="16"
              cy="10"
              rx="14"
              ry="8"
              fill="#FFFFFF"
              stroke={COLORS.primary}
              strokeWidth="2"
            />
            <Line x1="16" y1="3" x2="16" y2="17" stroke={COLORS.primary} strokeWidth="1.5" />
          </Svg>
        ))}
      </View>
      <AppText variant={large ? 'heading' : 'body'} bold color={COLORS.textPrimary} align="center">
        {`\u202B${count} ${label}\u202C`}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  pillsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pillSvg: {
    marginHorizontal: 1,
  },
});
