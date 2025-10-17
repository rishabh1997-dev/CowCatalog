import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import Styles from '@theme/Styles';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  required = false,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const inputContainerStyle = [
    styles.inputContainer,
    isFocused && styles.focused,
    error && styles.error,
    containerStyle,
  ];

  const inputTextStyle = [
    styles.input,
    inputStyle,
  ];

  const labelTextStyle = [
    styles.label,
    required && styles.required,
    labelStyle,
  ];

  return (
    <View style={styles.container}>
      {label && (
        <Text style={labelTextStyle}>
          {label}
          {required && <Text style={styles.asterisk}> *</Text>}
        </Text>
      )}
      <View style={inputContainerStyle}>
        <TextInput
          style={inputTextStyle}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor={Styles.colors.grey_scale.grey_400}
          {...textInputProps}
        />
      </View>
      {error && (
        <Text style={[styles.errorText, errorStyle]}>{error}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.secondary,
    marginBottom: 8,
  },
  required: {
    color: Styles.colors.status.error,
  },
  asterisk: {
    color: Styles.colors.status.error,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Styles.colors.grey_scale.grey_300,
    borderRadius: Styles.borderRadius.medium.borderRadius,
    backgroundColor: Styles.colors.background.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  focused: {
    borderColor: Styles.colors.primary.blue,
    borderWidth: 2,
  },
  error: {
    borderColor: Styles.colors.status.error,
  },
  input: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.primary,
    padding: 0,
    margin: 0,
  },
  errorText: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.status.error,
    marginTop: 4,
  },
});

export default Input;
