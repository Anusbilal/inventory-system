import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { CrossIcon } from '~/assets/svgs';
import { COLORS, TYPOGRAPHY } from '~/constants';
import Table from '../table/Table';
import { SELECT_PRODUCT_HEAD } from '~/constants/tableData';
import RadioButton from '../buttons/RadioButton'; // replace with Checkbox if available
import AppFooter from '../footer/AppFooter';
import { Button } from '..';

export type Tdata = {
  name: string;
  _id: string;
};

type TProps = {
  visible: boolean;
  onClose?: () => void;
  handlePageChange: () => void;
  title?: string;
  searchValue?: string;
  handleSearchValue?: (e: string) => void;
  handleSelect: (items: Tdata[]) => void;
  selected?: string[]; // multiple selected
  searchPlaceholder: string;
  data?: Tdata[];
};

const SelectMultipleModal = ({
  visible,
  onClose,
  title,
  handleSearchValue,
  searchValue,
  handleSelect,
  selected = [],
  data,
  searchPlaceholder,
  handlePageChange,
}: TProps) => {
  const [selectedItems, setSelectedItems] = useState<string[]>(selected);

  useEffect(() => {
    setSelectedItems(selected);
  }, [selected]);

  const toggleSelect = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  const handleConfirm = () => {
    const selectedData =
      data?.filter(item => selectedItems.includes(item._id)) || [];
    handleSelect(selectedData);
    onClose?.();
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}>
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
            <FlatList
              data={data}
              keyExtractor={item => item._id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => toggleSelect(item._id)}
                  activeOpacity={0.7}
                  style={styles.row}>
                  <Text style={styles.cell}>{item.name || 'N/A'}</Text>
                  <RadioButton selected={selectedItems.includes(item._id)} />
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>No results found</Text>
                </View>
              }
              onEndReached={handlePageChange}
              onEndReachedThreshold={0.2}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.contentContainerStyle}
            />
          </Table>
        </View>

        <View style={styles.buttonContainer}>
          <AppFooter
            placeholder={searchPlaceholder}
            onChange={handleSearchValue}
            value={searchValue}
            containerStyle={{ position: 'relative' }}
          />

          <View style={styles.innerButtonContainer}>
            <Button text="Submit" onPress={handleConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SelectMultipleModal;

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.backdrop,
  },
  contentContainerStyle: {
    paddingBottom: 182,
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 14,
    maxHeight: '95%',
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
    borderColor: COLORS.grey200,
    borderTopWidth: 1,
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
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.grey100,
    padding: 12,
    paddingBottom: 24,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '100%',
  },
  innerButtonContainer: {
    height: 91,
    backgroundColor: COLORS.grey100,
    borderTopWidth: 1,
    borderTopColor: COLORS.grey200,
    paddingHorizontal: 20,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
