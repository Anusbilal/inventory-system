import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { IconProps } from '~/types/icon.types';

type TProps = {
  iconProps?: IconProps;
  icon: React.ComponentType<IconProps>;
  onPress?: () => void;
  text?: string;
  buttonContainerStyle?: StyleProp<ViewStyle>;
  isDisabled?: boolean;
};

const IconButton = ({
  icon: Icon,
  onPress,
  iconProps,
  text,
  buttonContainerStyle,
  isDisabled,
}: TProps) => {
  return (
    <TouchableOpacity
      style={[styles.btn, isDisabled && styles.disabled, buttonContainerStyle]}
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}>
      <Icon color={COLORS.white} {...iconProps} />
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default IconButton;

const styles = StyleSheet.create({
  btn: {
    height: 40,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    paddingHorizontal: 18,
    flexDirection: 'row',
    gap: 10,
  },
  text: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.white,
    textTransform: 'capitalize',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  disabled: {
    backgroundColor: COLORS.disabledBlue,
  },
});
