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
        onClose={() => toggleModal('selectProduct', false)}
        title="Select Product"
        handleSearchValue={e => setSearchStore(e)}
        searchValue={searchStore}
        handleSelect={item => handleChange('product', item)}
        selected={manageInventoryDetail?.product}
        searchPlaceholder="Search product by sku"
        data={Array.from({ length: 10 }).map((_, index) => ({
          id: index,
          name: `Product ${index}`,
        }))}
      />

      <SelectModal
        visible={modals.selectStore}
        onClose={() => toggleModal('selectStore', false)}
        title="Select Store"
        handleSearchValue={e => setSearchProduct(e)}
        searchValue={searchProduct}
        handleSelect={item => handleChange('store', item)}
        selected={manageInventoryDetail?.store}
        searchPlaceholder="Search store by name"
        data={Array.from({ length: 10 }).map((_, index) => ({
          id: index,
          name: `Store ${index}`,
        }))}
      />

      <ManageInventoryModal
        visible={modals.manageInventory}
        onClose={() => toggleModal('manageInventory', false)}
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
