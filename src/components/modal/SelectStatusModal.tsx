import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import ModalContainer from '../containers/ModalContainer';
import { Button, RadioButton } from '..';
import { COLORS, TYPOGRAPHY } from '~/constants';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  handleSelect: (value: string) => void;
  handleProduct: () => void;
  selected: string;
};

const SelectStatusModal = ({
  handleSelect,
  visible,
  onClose,
  handleProduct,
  selected,
}: TProps) => {
  return (
    <ModalContainer visible={visible} onClose={onClose} title="Select Status">
      <View style={styles.innerContainer}>
        <TouchableOpacity
          onPress={() => {
            handleSelect('Active');
            onClose && onClose();
          }}
          activeOpacity={0.7}
          style={[styles.container, styles.border]}>
          <Text style={styles.text}>Active</Text>
          <RadioButton selected={selected === 'Active'} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            handleSelect('Inactive');
            onClose && onClose();
          }}
          activeOpacity={0.7}
          style={styles.container}>
          <Text style={styles.text}>Inactive</Text>
          <RadioButton selected={selected === 'Inactive'} />
        </TouchableOpacity>
      </View>

      <Button text="Submit" onPress={handleProduct} />
    </ModalContainer>
  );
};

export default SelectStatusModal;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 36,
    backgroundColor: COLORS.white,
  },
  text: {
    ...TYPOGRAPHY.subheading1,
    textAlign: 'left',
    color: COLORS.black,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  border: {
    borderBottomWidth: 1,
    borderColor: COLORS.grey200,
  },
  innerContainer: {},
});
