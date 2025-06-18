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
import { HOME_DATA } from '~/constants/dummyData';
import { TRootStackParamList } from '~/types/screen.types';
import { TStore } from '~/types/store.types';
import { TProduct } from '~/types/product.types';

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
  } = useHome();

  return (
    <ContainerHeader
      header
      title="Home"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}>
      <View style={styles.grid}>
        {HOME_DATA.map((item, index) => (
          <HomeCard
            qty={item?.qty}
            title={item?.title}
            key={index}
            onPress={() =>
              navigation.navigate(item?.navigateTo as keyof TRootStackParamList)
            }
          />
        ))}
      </View>

      <IconButton
        icon={PlusIcon}
        iconProps={{ width: 20, height: 20 }}
        onPress={() => toggleModal('manageInventory', true)}
        text="Manage Inventory"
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
        handleSelect={item =>
          setManageInventoryDetail(prev => ({
            ...prev,
            product_id: { _id: item?._id, sku: item?.name },
          }))
        }
        selected={(manageInventoryDetail?.product_id as TProduct)?._id}
        searchPlaceholder="Search product by sku"
        data={availableProducts?.map(item => ({
          _id: item?._id,
          name: item?.sku,
          qty: String(item?.quantity),
        }))}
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
        handleSelect={item =>
          setManageInventoryDetail(prev => ({
            ...prev,
            store: { _id: item?._id, name: item?.name },
          }))
        }
        selected={(manageInventoryDetail?.store as TStore)?._id}
        searchPlaceholder="Search store by name"
        data={availableStores?.map(item => ({
          _id: item?._id,
          name: item?.name,
        }))}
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
