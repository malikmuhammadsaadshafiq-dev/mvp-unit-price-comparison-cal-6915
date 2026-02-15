import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Theme } from '../constants/theme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export const NeobrutalismButton: React.FC<Props> = ({ 
  title, 
  onPress, 
  variant = 'primary',
  style,
  textStyle,
  disabled = false
}) => {
  const [pressed, setPressed] = React.useState(false);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      style={[
        styles.button,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.text, variant === 'secondary' && styles.secondaryText, textStyle]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.accent,
    borderWidth: Theme.borderWidth,
    borderColor: Theme.colors.black,
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Theme.colors.black,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  primary: {
    backgroundColor: Theme.colors.accent,
  },
  secondary: {
    backgroundColor: Theme.colors.white,
  },
  pressed: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontFamily: Theme.fonts.bold,
    fontSize: 16,
    color: Theme.colors.black,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  secondaryText: {
    color: Theme.colors.black,
  },
});