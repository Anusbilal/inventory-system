import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {
  ActivityCard,
  ActivityFilterModal,
  AppFooter,
  ContainerHeader,
  SelectModal,
} from '~/components';
import { FilterIcon } from '~/assets/svgs';
import { useActivity, useFetchProductsAndStores } from '~/hook';
import DatePicker from 'react-native-date-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { ACCESS } from '~/constants/accessData';
import { TProduct } from '~/types/product.types';
import { TStore } from '~/types/store.types';

const Activities = () => {
  const {
    toggleModal,
    modals,
    filterDate,
    setFilterDate,
    availableActivities,
    handleApplyFilter,
    handleClearFilter,
    hasAccess,
    fetchNextPage,
    hasNextPage,
  } = useActivity();

  const {
    searchProduct,
    setSearchProduct,
    searchStore,
    setSearchStore,
    fetchStoresNextPage,
    hasStoreNextPage,
    fetchProductsNextPage,
    hasProductNextPage,
    availableProducts,
    availableStores,
  } = useFetchProductsAndStores(!!modals?.product, !!modals?.store);

  const inset = useSafeAreaInsets();

  return (
    <ContainerHeader
      title="Activites"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}
      footer={
        <AppFooter
          isbutton
          onPressButton={() => toggleModal('filter', true)}
          buttonText="Filter"
          icon={FilterIcon}
          containerStyle={{
            bottom: 40 + inset.bottom,
          }}
          isDisabled={!hasAccess(ACCESS.VIEW_ACTIVITIES)}
        />
      }>
      <FlatList
        data={
          hasAccess(ACCESS.VIEW_ACTIVITIES)
            ? availableActivities?.pages.flatMap(page => page.activities)
            : []
        }
        keyExtractor={(item, index) => item?.date_time + index}
        renderItem={({ item, index }) => <ActivityCard {...item} key={index} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {hasAccess(ACCESS.VIEW_ACTIVITIES)
                ? 'No activities found'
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

      <DatePicker
        modal
        open={modals?.startDate}
        date={
          filterDate?.startDate instanceof Date
            ? filterDate.startDate
            : new Date()
        }
        onConfirm={date => {
          toggleModal('startDate', false);

          if (filterDate?.endDate && date > filterDate.endDate) {
            Alert.alert('Invalid Date', 'Start date cannot be after end date.');
            return;
          }

          setFilterDate(prev => ({ ...prev, startDate: date }));
        }}
        onCancel={() => toggleModal('startDate', false)}
      />

      <DatePicker
        modal
        open={modals?.endDate}
        date={
          filterDate?.endDate instanceof Date ? filterDate.endDate : new Date()
        }
        onConfirm={date => {
          toggleModal('endDate', false);

          if (filterDate?.startDate && date < filterDate.startDate) {
            Alert.alert(
              'Invalid Date',
              'End date cannot be before start date.',
            );
            return;
          }

          setFilterDate(prev => ({ ...prev, endDate: date }));
        }}
        onCancel={() => toggleModal('endDate', false)}
      />

      <SelectModal
        visible={modals?.product}
        onClose={() => {
          toggleModal('product', false);
          setSearchProduct('');
        }}
        title="Select Product"
        handleSearchValue={(e: string) => setSearchProduct(e)}
        searchValue={searchProduct}
        handleSelect={item => {
          setFilterDate(prev => ({
            ...prev,
            product_id: { _id: item?._id, sku: item?.name },
          }));
        }}
        selected={(filterDate?.product_id as TProduct)?._id}
        searchPlaceholder="Search product by sku"
        data={
          hasAccess(ACCESS.VIEW_PRODUCTS)
            ? availableProducts?.map(item => ({
                _id: item?._id,
                name: item?.sku,
              }))
            : undefined
        }
        handlePageChange={() => {
          if (hasProductNextPage) fetchProductsNextPage();
        }}
      />

      <SelectModal
        visible={modals?.store}
        onClose={() => {
          toggleModal('store', false);
          setSearchStore('');
        }}
        title="Select Store"
        handleSearchValue={(e: string) => setSearchStore(e)}
        searchValue={searchStore}
        handleSelect={item => {
          setFilterDate(prev => ({
            ...prev,
            store: { _id: item?._id, name: item?.name },
          }));
        }}
        selected={(filterDate?.store as TStore)?._id}
        searchPlaceholder="Search store by name"
        data={
          hasAccess(ACCESS.VIEW_STORES)
            ? availableStores?.map(item => ({
                _id: item?._id,
                name: item?.name,
              }))
            : undefined
        }
        handlePageChange={() => {
          if (hasStoreNextPage) fetchStoresNextPage();
        }}
      />

      <ActivityFilterModal
        visible={modals?.filter}
        onClose={() => {
          toggleModal('filter', false);
        }}
        activityFilterDetail={filterDate}
        handleApplyFilter={handleApplyFilter}
        handleOpenEndDate={() => toggleModal('endDate', true)}
        handleOpenStartDate={() => toggleModal('startDate', true)}
        handleClearFilter={handleClearFilter}
        handleOpenSelectProductModal={() => toggleModal('product', true)}
        handleOpenSelectStoreModal={() => toggleModal('store', true)}
      />
    </ContainerHeader>
  );
};

export default Activities;

const styles = StyleSheet.create({
  nonScrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 14,
  },
  contentContainerStyle: {
    paddingBottom: 200,
  },
  emptyState: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    ...TYPOGRAPHY.subheading1,
    color: COLORS.black,
  },
});
