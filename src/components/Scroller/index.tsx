import React from 'react';
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from 'react-native-keyboard-aware-scroll-view';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';


interface ScrollerProps extends KeyboardAwareScrollViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  scrollEnabled?: boolean;
}

const Scroller = ({
  children,
  style,
  contentContainerStyle,
  scrollEnabled,
  ...props
}: ScrollerProps) => {
  return (
    <KeyboardAwareScrollView
      enableOnAndroid={false}
      style={[styles.container, style]}
      contentContainerStyle={contentContainerStyle}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      scrollEnabled={scrollEnabled}
      {...props}
    >
      {children}
    </KeyboardAwareScrollView>
  );
};


export default Scroller;

const styles = StyleSheet.create({  
  container: {
    flex: 1,
  },
});