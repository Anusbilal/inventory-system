import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  AppFooter,
  ContainerHeader,
  ProductModal,
  SelectStatusModal,
} from '~/components';
import Table from '~/components/table/Table';
import { PRODUCTS_HEAD } from '~/constants/tableData';
import { useProduct } from '~/hook';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { EditIcon } from '~/assets/svgs';
import { TProductStatus } from '~/types/product.types';
import { ACCESS } from '~/constants/accessData';

const Products = () => {
  const {
    setSearchProducts,
    searchProducts,
    toggleModal,
    modals,
    productDetail,
    fieldErrors,
    handleChange,
    handleProduct,
    fetchNextPage,
    hasNextPage,
    availableProducts,
    setFieldErrors,
    setProductDetail,
    hasAccess,
    navigation,
  } = useProduct();

  return (
    <ContainerHeader
      title="Products"
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}
      footer={
        <AppFooter
          placeholder="Search product by sku"
          onChange={e => setSearchProducts(e)}
          value={searchProducts}
          isbutton
          onPressButton={() => toggleModal('addProduct', true)}
          buttonText="Product"
          isDisabled={!hasAccess(ACCESS.CREATE_PRODUCT)}
        />
      }>
      <Table headers={PRODUCTS_HEAD}>
        <FlatList
          data={hasAccess(ACCESS.VIEW_PRODUCTS) ? availableProducts : undefined}
          keyExtractor={item => item?._id!}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.row}
              key={index}
              onPress={() =>
                navigation.navigate('ProductInStores', {
                  product_id: item?._id,
                })
              }>
              <Text style={[styles.cell, styles.firstCell]}>
                {item.sku || 'N/A'}
              </Text>
              <Text style={[styles.cell, styles.textCenter]}>
                {item.quantity || 0}
              </Text>

              <View style={styles.cell}>
                <View
                  style={[
                    styles.status,
                    {
                      backgroundColor:
                        item?.status === TProductStatus.ACTIVE
                          ? COLORS.green
                          : COLORS.red,
                    },
                  ]}
                />
              </View>

              <TouchableOpacity
                style={styles.cell}
                onPress={() => {
                  toggleModal('editProduct', true);
                  setProductDetail(item);
                }}
                disabled={!hasAccess(ACCESS.UPDATE_PRODUCT)}>
                <EditIcon
                  width={24}
                  height={24}
                  color={
                    hasAccess(ACCESS.UPDATE_PRODUCT)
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
                {hasAccess(ACCESS.VIEW_PRODUCTS)
                  ? 'No products found'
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

      <ProductModal
        fieldErrors={fieldErrors}
        handleChange={handleChange}
        handleOpenSelectStatusModal={() => toggleModal('selectStatus', true)}
        handleProduct={handleProduct}
        productDetail={productDetail}
        visible={modals?.addProduct || modals?.editProduct}
        onClose={() => {
          toggleModal('addProduct', false);
          toggleModal('editProduct', false);
          setProductDetail({
            status: TProductStatus.ACTIVE,
            sku: '',
          });
          setFieldErrors(null);
        }}
        title={modals?.addProduct ? 'Add Product' : 'Update Product'}
      />

      <SelectStatusModal
        handleProduct={handleProduct}
        handleSelect={e => {
          handleChange('status', e);
        }}
        selected={productDetail?.status!}
        visible={modals?.selectStatus}
        onClose={() => toggleModal('selectStatus', false)}
      />
    </ContainerHeader>
  );
};

export default Products;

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
    flex: 2,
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
  status: {
    width: 14,
    height: 14,
    borderRadius: 14,
  },
});
