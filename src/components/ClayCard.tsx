import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, SHADOWS } from '../constants/theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const ClayCard: React.FC<Props> = ({ children, style }) => {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 16,
    marginVertical: 8,
    ...SHADOWS.clay,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
});