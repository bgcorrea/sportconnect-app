import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getDeporteTheme } from '../theme/colors';

interface Props {
  deporteName: string;
  size?: 'small' | 'large';
}

export function CanchaImagePlaceholder({ deporteName, size = 'small' }: Props) {
  const { color, emoji } = getDeporteTheme(deporteName);
  const isLarge = size === 'large';

  return (
    <View style={[styles.container, { backgroundColor: color }, isLarge && styles.large]}>
      <Text style={[styles.emoji, isLarge && styles.emojiLarge]}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 80,
    height: 80,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  large: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  emoji: {
    fontSize: 32,
  },
  emojiLarge: {
    fontSize: 72,
  },
});
