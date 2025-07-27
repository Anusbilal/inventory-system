import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { AppFooter, ContainerHeader, StoreModal } from '~/components';
import Table from '~/components/table/Table';
import { STORES_HEAD } from '~/constants/tableData';
import { useStore } from '~/hook';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { EditIcon } from '~/assets/svgs';
import { ACCESS } from '~/constants/accessData';

const Stores = () => {
  const {
    setSearchStores,
    searchStores,
    toggleModal,
    modals,
    storeDetail,
    fieldErrors,
    handleChange,
    handleStore,
    fetchNextPage,
    hasNextPage,
    availableStores,
    setFieldErrors,
    setStoreDetail,
    hasAccess,
    navigation,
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
          isDisabled={!hasAccess(ACCESS.CREATE_STORE)}
        />
      }>
      <Table headers={STORES_HEAD}>
        <FlatList
          data={hasAccess(ACCESS.VIEW_STORES) ? availableStores : undefined}
          keyExtractor={item => item?._id!}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.row}
              key={index}
              onPress={() =>
                navigation.navigate('StoreContainsProducts', {
                  store_id: item?._id,
                })
              }>
              <Text style={[styles.cell, styles.firstCell]}>
                {item.name || 'N/A'}
              </Text>
              <Text style={[styles.cell, styles.textCenter]}>
                {item.items_quantity || 0}
              </Text>

              <TouchableOpacity
                style={styles.cell}
                onPress={e => {
                  e.stopPropagation();
                  toggleModal('editStore', true);
                  setStoreDetail(item);
                }}
                disabled={!hasAccess(ACCESS.UPDATE_STORE)}>
                <EditIcon
                  width={24}
                  height={24}
                  color={
                    hasAccess(ACCESS.UPDATE_STORE)
                      ? COLORS.grey
                      : COLORS.disabledGrey
                  }
                />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                {hasAccess(ACCESS.VIEW_STORES)
                  ? 'No stores found'
                  : 'No access granted.'}
              </Text>
            </View>
          }
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainerStyle}
        />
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
          setStoreDetail({ name: '' });
          setFieldErrors(null);
        }}
        title={modals?.addStore ? 'Add Store' : 'Update Store'}
      />
    </ContainerHeader>
  );
};

export default Stores;

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: 200,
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
