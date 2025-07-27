import {
  KeyboardTypeOptions,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, { useState } from 'react';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { IconProps } from '~/types/icon.types';
import { EyeOffIcon, EyeOpen } from '~/assets/svgs';

type TProps = {
  icon?: React.ComponentType<IconProps>;
  iconProps?: IconProps;
  placeholder: string;
  isPassword?: boolean;
  errorMessage?: string;
  label?: string;
  value?: string;
  onChange?: (e: string) => void;
  onPressRightIcon?: () => void;
  editable?: boolean;
  keyboardType?: KeyboardTypeOptions;
  height?: number;
  containerStyle?: StyleProp<ViewStyle>;
  parentContainerStyle?: StyleProp<ViewStyle>;
  isRightIcon?: React.ComponentType<IconProps>;
};

const InputField = ({
  icon: Icon,
  iconProps,
  placeholder,
  isPassword = false,
  errorMessage,
  label,
  value,
  onChange,
  containerStyle,
  editable = true,
  keyboardType = 'default',
  height = 36,
  isRightIcon: RightIcon,
  onPressRightIcon,
  parentContainerStyle,
}: TProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(!isPassword);

  return (
    <View style={[parentContainerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.container,
          errorMessage ? styles.errorBorder : styles.activeBorder,
          { height },
          containerStyle,
        ]}>
        {Icon && (
          <Icon style={styles.icon} color={COLORS.grey} {...iconProps} />
        )}

        <TextInput
          style={[styles.input, { minHeight: height }]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.grey}
          secureTextEntry={!isPasswordVisible}
          value={value}
          onChangeText={e => typeof onChange === 'function' && onChange(e)}
          editable={editable}
          keyboardType={keyboardType}
        />

        {RightIcon && !isPassword && (
          <TouchableOpacity
            onPress={onPressRightIcon}
            hitSlop={{ bottom: 15, top: 15, right: 20, left: 300 }}>
            <RightIcon />
          </TouchableOpacity>
        )}

        {isPassword ? (
          <TouchableOpacity
            onPress={() => {
              setIsPasswordVisible(!isPasswordVisible);
            }}
            hitSlop={{ bottom: 20, top: 20, right: 20, left: 20 }}>
            {isPasswordVisible ? (
              <EyeOffIcon color={COLORS.grey} />
            ) : (
              <EyeOpen />
            )}
          </TouchableOpacity>
        ) : null}
      </View>

      {errorMessage && <Text style={styles.inputError}>{errorMessage}</Text>}
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  label: {
    ...TYPOGRAPHY.subheading,
    marginBottom: 5,
    color: COLORS.black,
  },
  container: {
    flexDirection: 'row',
    height: 44,
    width: '100%',
    borderRadius: 3,
    paddingHorizontal: 16,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    position: 'relative',
  },
  activeBorder: {
    borderColor: COLORS.grey200,
    borderWidth: 1,
  },
  errorBorder: {
    borderColor: COLORS.error,
    borderWidth: 1,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    color: COLORS.black,
    paddingVertical: 0,
    marginVertical: 0,
    ...TYPOGRAPHY.subheading1,
    minHeight: 44,
    textAlignVertical: 'center',
    includeFontPadding: false,
    flex: 1,
  },
  inputError: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.error,
    marginTop: 6,
  },
});
