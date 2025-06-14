import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '~/constants';

type RadioButtonProps = {
  selected: boolean;
  onPress?: () => void;
};

const RadioButton = ({ selected, onPress }: RadioButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.radioOuter, selected && styles.selected]}
      activeOpacity={0.8}
      onPress={onPress}>
      {selected && <View style={styles.radioInner} />}
    </TouchableOpacity>
  );
};

export default RadioButton;

const styles = StyleSheet.create({
  radioOuter: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.grey200,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  radioInner: {
    height: 16,
    width: 16,
    borderRadius: 10,
    backgroundColor: COLORS.blue,
  },
  selected: { width: 21, height: 21 },
});
