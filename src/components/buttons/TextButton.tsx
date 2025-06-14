import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { COLORS, FONTS } from '~/constants';

type TProps = {
  text?: string;
  clickableText?: string;
  color?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  clickableTextStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
};

const TextButton = ({
  text,
  clickableText,
  color = COLORS.blue,
  onPress,
  style,
  textStyle,
  clickableTextStyle,
  disabled,
}: TProps) => {
  return (
    <View style={[styles.row, style]}>
      {text ? <Text style={[styles.text, textStyle]}>{text}</Text> : null}

      {clickableText ? (
        <TouchableOpacity
          activeOpacity={0.5}
          onPress={onPress}
          disabled={disabled}>
          <Text style={[styles.clickable, { color }, clickableTextStyle]}>
            {clickableText}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default TextButton;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  clickable: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    fontWeight: '500',
    color: COLORS.blue,
    marginLeft: 6,
  },
  text: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    fontWeight: '500',
  },
});
