import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import React from 'react';
import { COLORS } from '~/constants';
import InputField from '../inputs/InputField';
import { PlusIcon, SearchIcon } from '~/assets/svgs';
import IconButton from '../buttons/IconButton';
import { IconProps } from '~/types/icon.types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TProps = {
  placeholder?: string;
  value?: string;
  onChange?: (e: string) => void;
  onPressButton?: () => void;
  isbutton?: boolean;
  buttonText?: string;
  icon?: React.ComponentType<IconProps>;
  containerStyle?: StyleProp<ViewStyle>;
  isDisabled?: boolean;
};

const AppFooter = ({
  placeholder,
  onChange,
  value,
  onPressButton,
  isbutton,
  icon = PlusIcon,
  buttonText = 'Product',
  containerStyle,
  isDisabled,
}: TProps) => {
  const inset = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        containerStyle,
        !containerStyle && { bottom: inset.bottom },
      ]}>
      {isbutton && icon && (
        <View style={styles.buttonContainer}>
          <IconButton
            icon={icon}
            iconProps={{ width: 20, height: 20 }}
            onPress={onPressButton}
            text={buttonText}
            buttonContainerStyle={[!isDisabled && styles.buttonContainerStyle]}
            isDisabled={isDisabled}
          />
        </View>
      )}

      {placeholder && (
        <View style={styles.innerContainer}>
          <InputField
            icon={SearchIcon}
            placeholder={placeholder}
            onChange={onChange}
            value={value}
          />
        </View>
      )}
    </View>
  );
};

export default AppFooter;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 16,
    width: '100%',
  },
  buttonContainer: {
    paddingRight: 20,
  },

  innerContainer: {
    height: 91,
    backgroundColor: COLORS.grey100,
    borderTopWidth: 1,
    borderTopColor: COLORS.grey200,
    paddingHorizontal: 20,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainerStyle: {
    shadowColor: COLORS.black,
    shadowOffset: {
      width: -4,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
