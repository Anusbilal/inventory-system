import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { AppFooter, ContainerHeader, StoreModal } from '~/components';
import Table from '~/components/table/Table';
import { STORES_HEAD } from '~/constants/tableData';
import { useStore } from '~/hook';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { EditIcon } from '~/assets/svgs';

const Stores = () => {
  const {
    setSearchStores,
    searchStores,
    filteredData,
    toggleModal,
    modals,
    storeDetail,
    fieldErrors,
    handleChange,
    handleStore,
  } = useStore();

  return (
    <ContainerHeader
      title="Stores"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}
      footer={
        <AppFooter
          placeholder="Search stores by name"
          onChange={e => setSearchStores(e)}
          value={searchStores}
          isbutton
          onPressButton={() => toggleModal('addStore', true)}
          buttonText="Store"
        />
      }>
      <Table
        headers={STORES_HEAD}
        contentContainerStyle={styles.contentContainerStyle}>
        {filteredData!.length > 0 ? (
          filteredData?.map((item, index) => (
            <View style={styles.row} key={index}>
              <Text style={[styles.cell, styles.firstCell]}>{item.name}</Text>
              <Text style={[styles.cell, styles.textCenter]}>{item.items}</Text>

              <TouchableOpacity
                style={styles.cell}
                onPress={() => {
                  toggleModal('editStore', true);
                  handleChange('storeName', item?.name);
                }}>
                <EditIcon width={24} height={24} />
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No results found</Text>
          </View>
        )}
      </Table>

      <StoreModal
        fieldErrors={fieldErrors}
        handleChange={handleChange}
        handleStore={handleStore}
        storeDetail={storeDetail}
        visible={modals?.addStore || modals?.editStore}
        onClose={() => {
          toggleModal('addStore', false);
          toggleModal('editStore', false);
          handleChange('storeName', '');
        }}
        title={modals?.addStore ? 'Add Store' : 'Update Store'}
      />
    </ContainerHeader>
  );
};

export default Stores;

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: 180,
  },
  nonScrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 14,
    paddingHorizontal: 0,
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
    gap: 18,
  },
  cell: {
    flex: 1,
    ...TYPOGRAPHY.subheading1,
    textAlign: 'left',
    color: COLORS.black,
    textAlignVertical: 'center',
    includeFontPadding: false,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstCell: {
    flex: 3,
  },
  textCenter: {
    textAlign: 'center',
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
