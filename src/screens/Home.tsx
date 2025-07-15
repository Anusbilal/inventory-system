import { StyleSheet, View } from 'react-native';
import React from 'react';
import {
  ContainerHeader,
  HomeCard,
  IconButton,
  ManageInventoryModal,
  SelectModal,
} from '~/components';
import { PlusIcon } from '~/assets/svgs';
import { useHome } from '~/hook';
import { HOME_DATA, titleToKeyMap } from '~/constants/dummyData';
import { THomeNavigationType } from '~/types/screen.types';
import { TStore } from '~/types/store.types';
import { TProduct } from '~/types/product.types';
import { ACCESS } from '~/constants/accessData';

const Home = () => {
  const {
    toggleModal,
    modals,
    fieldErrors,
    handleChange,
    handleManageInventory,
    manageInventoryDetail,
    searchProduct,
    setSearchProduct,
    searchStore,
    setSearchStore,
    navigation,
    handleStorePageChange,
    handleProductPageChange,
    availableProducts,
    availableStores,
    setManageInventoryDetail,
    setFieldErrors,
    analytics,
    hasAccess,
  } = useHome();

  return (
    <ContainerHeader
      header
      title="Home"
      isBackButton={false}
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}>
      <View style={styles.grid}>
        {HOME_DATA.map((item, index) => (
          <HomeCard
            qty={analytics?.[titleToKeyMap[item.title]] || 0}
            title={item?.title}
            key={index}
            onPress={() =>
              navigation.navigate(item?.navigateTo as keyof THomeNavigationType)
            }
          />
        ))}
      </View>

      <IconButton
        icon={PlusIcon}
        iconProps={{ width: 20, height: 20 }}
        onPress={() => toggleModal('manageInventory', true)}
        text="Manage Inventory"
        isDisabled={!hasAccess(ACCESS.CREATE_INVENTORY)}
      />

      <SelectModal
        visible={modals.selectProduct}
        onClose={() => {
          toggleModal('selectProduct', false);
          setSearchProduct('');
        }}
        title="Select Product"
        handleSearchValue={e => setSearchProduct(e)}
        searchValue={searchProduct}
        handleSelect={item => {
          setManageInventoryDetail(prev => ({
            ...prev,
            product_id: { _id: item?._id, sku: item?.name },
          }));
          setFieldErrors(prevErrors => {
            if (!prevErrors) return null;
            return {
              ...prevErrors,
              product_id: {},
            };
          });
        }}
        selected={(manageInventoryDetail?.product_id as TProduct)?._id}
        searchPlaceholder="Search product by sku"
        data={
          hasAccess(ACCESS.VIEW_PRODUCTS)
            ? availableProducts?.map(item => ({
                _id: item?._id,
                name: item?.sku,
                qty: String(item?.quantity),
              }))
            : undefined
        }
        handlePageChange={handleProductPageChange}
      />

      <SelectModal
        visible={modals.selectStore}
        onClose={() => {
          toggleModal('selectStore', false);
          setSearchStore('');
        }}
        title="Select Store"
        handleSearchValue={e => setSearchStore(e)}
        searchValue={searchStore}
        handleSelect={item => {
          setManageInventoryDetail(prev => ({
            ...prev,
            store: { _id: item?._id, name: item?.name },
          }));
          setFieldErrors(prevErrors => {
            if (!prevErrors) return null;
            return {
              ...prevErrors,
              store: {},
            };
          });
        }}
        selected={(manageInventoryDetail?.store as TStore)?._id}
        searchPlaceholder="Search store by name"
        data={
          hasAccess(ACCESS.VIEW_STORES)
            ? availableStores?.map(item => ({
                _id: item?._id,
                name: item?.name,
              }))
            : undefined
        }
        handlePageChange={handleStorePageChange}
      />

      <ManageInventoryModal
        visible={modals.manageInventory}
        onClose={() => {
          toggleModal('manageInventory', false);
          setFieldErrors(null);
          setManageInventoryDetail({
            product_id: { _id: '' },
            store: { _id: '' },
            quantity: '',
          });
        }}
        fieldErrors={fieldErrors}
        handleChange={handleChange}
        handleManageInventory={handleManageInventory}
        manageInventoryDetail={manageInventoryDetail}
        handleOpenSelectProductModal={() => toggleModal('selectProduct', true)}
        handleOpenSelectStoreModal={() => toggleModal('selectStore', true)}
      />
    </ContainerHeader>
  );
};

export default Home;

const styles = StyleSheet.create({
  nonScrollableContainerStyle: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 17,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 17,
  },
});
