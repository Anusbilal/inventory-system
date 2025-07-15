import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { ContainerHeader } from '~/components';
import Table from '~/components/table/Table';
import { PRODUCTS_IN_STORE_HEAD } from '~/constants/tableData';
import { COLORS, TYPOGRAPHY } from '~/constants';
import { useProductInStores } from '~/hook';
import { ACCESS } from '~/constants/accessData';

const ProductInStores = () => {
  const { data, hasAccess } = useProductInStores();

  return (
    <ContainerHeader
      title={data?.product.sku}
      nonScrollableContainerStyle={styles.nonScrollableContainerStyle}>
      <Table headers={PRODUCTS_IN_STORE_HEAD}>
        <FlatList
          data={hasAccess(ACCESS.VIEW_PRODUCTS) ? data?.stores : undefined}
          keyExtractor={item => item?.store_id!}
          renderItem={({ item, index }) => (
            <View style={styles.row} key={index}>
              <Text style={[styles.cell, styles.firstCell]}>
                {item.name || 'N/A'}
              </Text>
              <Text style={[styles.cell, styles.textCenter]}>
                {item.items_quantity || 0}
              </Text>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                {hasAccess(ACCESS.VIEW_PRODUCTS)
                  ? 'No stores found'
                  : 'No access granted.'}
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainerStyle}
        />
      </Table>
    </ContainerHeader>
  );
};

export default ProductInStores;

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: 100,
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
