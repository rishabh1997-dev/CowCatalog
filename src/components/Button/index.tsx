import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import Styles from '@theme/Styles';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const buttonStyle = [
    styles.button,
    styles[variant],
    styles[size],
    disabled && styles.disabled,
    style,
  ];

  const buttonTextStyle = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#FFFFFF' : Styles.colors.grey_scale.grey_600}
          size="small"
        />
      ) : (
        <Text style={buttonTextStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: Styles.borderRadius.medium.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primary: {
    backgroundColor: Styles.colors.primary.blue,
  },
  secondary: {
    backgroundColor: Styles.colors.grey_scale.grey_200,
  },
  outline: {
    backgroundColor: Styles.colors.transparent,
    borderWidth: 1,
    borderColor: Styles.colors.primary.blue,
  },
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  medium: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    minHeight: 44,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    minHeight: 52,
  },
  disabled: {
    backgroundColor: Styles.colors.grey_scale.grey_300,
    borderColor: Styles.colors.grey_scale.grey_300,
  },
  text: {
    ...Styles.typography.fontMedium,
    textAlign: 'center',
  },
  primaryText: {
    color: Styles.colors.text.white,
  },
  secondaryText: {
    color: Styles.colors.grey_scale.grey_700,
  },
  outlineText: {
    color: Styles.colors.primary.blue,
  },
  smallText: {
    ...Styles.typography.fontSizes.small,
  },
  mediumText: {
    ...Styles.typography.fontSizes.medium,
  },
  largeText: {
    ...Styles.typography.fontSizes.large,
  },
  disabledText: {
    color: Styles.colors.text.disabled,
  },
});

export default Button;
