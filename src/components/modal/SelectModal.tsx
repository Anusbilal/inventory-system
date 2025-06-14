import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { useMemo } from 'react';
import { CrossIcon } from '~/assets/svgs';
import { COLORS, TYPOGRAPHY } from '~/constants';
import AppFooter from '../footer/AppFooter';
import Table from '../table/Table';
import { SELECT_PRODUCT_HEAD } from '~/constants/tableData';
import RadioButton from '../buttons/RadioButton';

type TProps = {
  visible: boolean;
  onClose?: () => void;
  title?: string;
  searchValue?: string;
  handleSearchValue?: (e: string) => void;
  handleSelect: (item: string) => void;
  selected?: string;
  searchPlaceholder: string;
  data?: {
    name: string;
    id: number;
  }[];
};

const SelectModal = ({
  visible,
  onClose,
  title,
  handleSearchValue,
  searchValue,
  handleSelect,
  selected,
  data,
  searchPlaceholder,
}: TProps) => {
  const filteredData = useMemo(() => {
    return data?.filter(item =>
      item.name.toLowerCase().includes(searchValue!.toLowerCase()),
    );
  }, [searchValue, data]);

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
      presentationStyle="overFullScreen">
      <View style={styles.modalWrapper}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <View style={styles.container}>
          <TouchableOpacity onPress={onClose} hitSlop={15} activeOpacity={0.5}>
            <CrossIcon style={styles.icon} width={24} height={24} />
          </TouchableOpacity>

          <Text style={styles.title}>{title}</Text>

          <Table headers={SELECT_PRODUCT_HEAD}>
            {filteredData!.length > 0 ? (
              filteredData?.map((item, index) => (
                <TouchableOpacity
                  onPress={() => {
                    handleSelect(item?.name);
                    onClose && onClose();
                  }}
                  activeOpacity={0.7}
                  style={styles.row}
                  key={index}>
                  <Text style={styles.cell}>{item.name}</Text>
                  <RadioButton selected={item?.name === selected} />
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No results found</Text>
              </View>
            )}
          </Table>
        </View>

        <AppFooter
          placeholder={searchPlaceholder}
          onChange={handleSearchValue}
          value={searchValue}
        />
      </View>
    </Modal>
  );
};

export default SelectModal;

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  backdrop: {
    backgroundColor: COLORS.backdrop,
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 14,
    maxHeight: '95%',
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.heading4,
    textAlign: 'center',
    marginBottom: 14,
    color: COLORS.black,
  },
  icon: {
    alignSelf: 'flex-end',
    marginRight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 7,
    paddingHorizontal: 20,
    minHeight: 36,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.grey200,
  },
  cell: {
    flex: 1,
    ...TYPOGRAPHY.subheading1,
    textAlign: 'left',
    color: COLORS.black,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.grey200,
  },
  emptyText: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
  },
});
