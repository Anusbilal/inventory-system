import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { COLORS, TYPOGRAPHY } from '~/constants';

type TProps = {
  onChange?: (e: string) => void;
  value?: string;
};

const SearchCustomer = ({ onChange, value }: TProps) => {
  return (
    <View style={styles.inputContainer}>
      <View style={styles.inputWrapper}>
        {/* <IconUserSearch color={COLORS.grey} size={20} /> */}
        <TextInput
          placeholder="Search Customers"
          placeholderTextColor={COLORS.grey}
          style={styles.input}
          value={value}
          onChangeText={e => typeof onChange === 'function' && onChange(e)}
        />
      </View>
    </View>
  );
};

export default SearchCustomer;

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: COLORS.white,
    height: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 9,
    },
    shadowOpacity: 0.48,
    shadowRadius: 11.95,
    elevation: 18,
  },
  inputWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    height: 45,
    ...TYPOGRAPHY.searchCustomerInput,
    color: COLORS.black,
  },
});
