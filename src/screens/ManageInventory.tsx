import { StyleSheet, View } from 'react-native';
import React from 'react';
import { useFetchProductsAndStores, useManageInventory } from '~/hook';
import {
  Button,
  ContainerHeader,
  InputField,
  ProductCard,
  SelectModal,
  SelectMultipleModal,
  TextButton,
} from '~/components';
import { ACCESS } from '~/constants/accessData';
import { TStore } from '~/types/store.types';
import { COLORS } from '~/constants';
import { ChevronDown } from '~/assets/svgs';

const ManageInventory = () => {
  const {
    manageInventoryDetail,
    fieldErrors,
    handleChange,
    handleManageInventory,
    toggleModal,
    modals,

    setManageInventoryDetail,
    handleSelectMultipleProducts,
    setFieldErrors,
    hasAccess,
    handleDeleteProduct,
    handleSelectSingleProduct,
    selectingProductIndex,
    setSelectingProductIndex,
  } = useManageInventory();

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
  } = useFetchProductsAndStores(
    !!modals?.selectProduct || !!modals?.selectMultipleProduct,
    !!modals?.selectStore,
  );

  return (
    <ContainerHeader
      title="Manage Inventory"
      scrollableContainerStyle={styles.scrollableContainerStyle}
      contentContainerStyle={styles.contentContainerStyle}
      scrollable
      footer={
        <View style={styles.buttonContainer}>
          <View style={styles.innerButtonContainer}>
            <Button
              text="Submit"
              disabled={!hasAccess(ACCESS.CREATE_INVENTORY)}
              onPress={handleManageInventory}
            />
          </View>
        </View>
      }>
      <View style={styles.container}>
        <InputField
          placeholder="Select Store"
          value={manageInventoryDetail?.store?.name}
          onChange={e => handleChange('store', e)}
          errorMessage={
            typeof fieldErrors?.store === 'string' ? fieldErrors?.store : ''
          }
          isRightIcon={ChevronDown}
          editable={false}
          onPressRightIcon={() => toggleModal('selectStore', true)}
        />

        <InputField
          placeholder="Reason (optional)"
          value={manageInventoryDetail?.reason}
          onChange={e => handleChange('reason', e)}
          errorMessage={fieldErrors?.reason}
        />

        {manageInventoryDetail.products?.map((item, index) => (
          <ProductCard
            key={item?.unique_id}
            index={index}
            fieldErrors={fieldErrors?.products?.[index]}
            handleOpenSelectProductModal={() => {
              setSelectingProductIndex(index);
              toggleModal('selectProduct', true);
            }}
            manageInventoryDetail={manageInventoryDetail?.products?.[index]}
            onDelete={() => handleDeleteProduct(index)}
            handleChange={(name, value) => {
              setManageInventoryDetail(prev => {
                const updatedProducts = [...(prev.products || [])];
                updatedProducts[index] = {
                  ...updatedProducts[index],

                  [name]: value,
                };

                return {
                  ...prev,
                  products: updatedProducts,
                };
              });

              setFieldErrors(prevErrors => {
                if (!prevErrors || !prevErrors.products) return prevErrors;
                const newErrors = [...prevErrors.products];
                newErrors[index] = {
                  ...newErrors[index],
                  [name]: '',
                };
                return {
                  ...prevErrors,
                  products: newErrors,
                };
              });
            }}
          />
        ))}

        <TextButton
          clickableText="+ Add Product"
          onPress={() => toggleModal('selectMultipleProduct', true)}
        />
      </View>

      <SelectMultipleModal
        visible={modals.selectMultipleProduct}
        onClose={() => {
          toggleModal('selectMultipleProduct', false);
          setSearchProduct('');
        }}
        title="Select Product"
        handleSearchValue={e => setSearchProduct(e)}
        searchValue={searchProduct}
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
        handlePageChange={() => {
          if (hasProductNextPage) fetchProductsNextPage();
        }}
        handleSelect={items => {
          handleSelectMultipleProducts(items);
        }}
        selected={
          (manageInventoryDetail.products?.length! > 0 &&
            manageInventoryDetail.products?.map(
              item => item?.product_id?._id!,
            )) ||
          []
        }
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
          handleSelectSingleProduct(item);
        }}
        selected={
          selectingProductIndex !== null
            ? manageInventoryDetail?.products?.[selectingProductIndex]
                ?.product_id?._id ?? ''
            : ''
        }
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
        handlePageChange={() => {
          if (hasStoreNextPage) fetchStoresNextPage();
        }}
      />
    </ContainerHeader>
  );
};

export default ManageInventory;

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: 150,
  },
  scrollableContainerStyle: {
    flexGrow: 1,
    marginTop: 30,
  },
  container: {
    gap: 20,
    flexDirection: 'column',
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
