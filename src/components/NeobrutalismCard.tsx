import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Theme } from '../constants/theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const NeobrutalismCard: React.FC<Props> = ({ children, style }) => {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.white,
    borderWidth: Theme.borderWidth,
    borderColor: Theme.colors.black,
    borderRadius: Theme.borderRadius,
    padding: Theme.spacing.lg,
    shadowColor: Theme.colors.black,
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
    marginBottom: Theme.spacing.lg,
  },
});