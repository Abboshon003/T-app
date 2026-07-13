import React from 'react';
import {Pressable, StyleSheet, Text, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {palette, radius, spacing, type} from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'gradient' | 'ghost';
  disabled?: boolean;
  style?: ViewStyle;
};

export function BigButton({
  label,
  onPress,
  variant = 'gradient',
  disabled = false,
  style,
}: Props) {
  if (variant === 'ghost') {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({pressed}) => [
          styles.base,
          styles.ghost,
          pressed && styles.pressed,
          disabled && styles.disabled,
          style,
        ]}>
        <Text style={styles.ghostLabel}>{label}</Text>
      </Pressable>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({pressed}) => [pressed && styles.pressed, disabled && styles.disabled, style]}>
      <LinearGradient
        colors={['#7C3AED', '#DB2777']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={[styles.base, styles.gradient]}>
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradient: {
    shadowColor: '#A855F7',
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: {width: 0, height: 6},
    elevation: 8,
  },
  ghost: {
    borderWidth: 1,
    borderColor: palette.cardBorder,
    backgroundColor: palette.card,
  },
  label: {...type.bold, color: '#FFFFFF'},
  ghostLabel: {...type.bold, color: palette.text},
  pressed: {opacity: 0.8, transform: [{scale: 0.98}]},
  disabled: {opacity: 0.4},
});
