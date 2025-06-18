import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import ModalContainer from '../containers/ModalContainer';
import { Button, RadioButton } from '..';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { TProductStatus } from '~/types/product.types';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  handleSelect: (value: TProductStatus) => void;
  handleProduct: () => void;
  selected: TProductStatus;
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
            handleSelect(TProductStatus.ACTIVE);
            onClose && onClose();
          }}
          activeOpacity={0.7}
          style={[styles.container, styles.border]}>
          <Text style={styles.text}>Active</Text>
          <RadioButton selected={selected === TProductStatus.ACTIVE} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            handleSelect(TProductStatus.INACTIVE);
            onClose && onClose();
          }}
          activeOpacity={0.7}
          style={styles.container}>
          <Text style={styles.text}>Inactive</Text>
          <RadioButton selected={selected === TProductStatus.INACTIVE} />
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
