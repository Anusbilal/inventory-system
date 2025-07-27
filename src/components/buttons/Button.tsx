import { useQuery } from '@tanstack/react-query';
import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { COLORS, TYPOGRAPHY } from '~/constants';

type TProps = {
  text: string;
  activeOpacity?: number;
  onPress?: () => void;
  buttonContainerstyle?: StyleProp<ViewStyle>;
  buttonTextstyle?: StyleProp<TextStyle>;
  iconColor?: string;
  disabled?: boolean;
};

const Button = ({
  text,
  activeOpacity,
  onPress,
  buttonContainerstyle,
  buttonTextstyle,
  disabled,
}: TProps) => {
  const { data: loading } = useQuery({
    queryKey: ['loading'],
    initialData: false,
    queryFn: () => false,
  });

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        { backgroundColor: isDisabled ? COLORS.disabledBlue : COLORS.blue },
        buttonContainerstyle,
      ]}
      activeOpacity={activeOpacity || 0.5}
      onPress={onPress}
      disabled={isDisabled}>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={COLORS.white}
          style={styles.icon}
        />
      ) : null}
      <Text style={[styles.text, buttonTextstyle]}>
        {loading ? 'Loading ...' : text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    height: 36,
    width: '100%',
    borderRadius: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: COLORS.white,
    ...TYPOGRAPHY.heading4,
    textTransform: 'capitalize',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  icon: {
    marginRight: 10,
  },
});

export default Button;
