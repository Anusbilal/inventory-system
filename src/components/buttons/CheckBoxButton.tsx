import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { CheckIcon } from '~/assets/svgs';

type TProps = {
  isActive?: boolean;
  onPress?: () => void;
  text?: string;
  textStyle?: StyleProp<TextStyle>;
};

const CheckBoxButton = ({ isActive, onPress, text, textStyle }: TProps) => {
  return (
    <TouchableOpacity style={styles.row} activeOpacity={0.5} onPress={onPress}>
      <View style={[styles.container, isActive && styles.activeContainer]}>
        {isActive && <CheckIcon width={14} height={14} />}
      </View>

      <Text style={[styles.text, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default CheckBoxButton;

const styles = StyleSheet.create({
  container: {
    width: 16,
    height: 16,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: COLORS.grey,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    alignItems: 'center',
    gap: 12,
    flexDirection: 'row',
    width: '50%',
  },
  activeContainer: {
    borderWidth: 0,
    backgroundColor: COLORS.blue,
  },
  text: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
});
