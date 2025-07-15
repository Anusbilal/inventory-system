import { TableHeader } from '~/components/table/Table';

export const SELECT_PRODUCT_HEAD: TableHeader[] = [{ title: 'Name' }];
export const SELECT_STORE_HEAD: TableHeader[] = [{ title: 'Name' }];
export const PRODUCTS_HEAD: TableHeader[] = [
  { title: 'Name', style: { flex: 2 } },
  { title: 'Qty', style: { textAlign: 'center' } },
  { title: 'Status', style: { textAlign: 'center' } },
  { title: 'Actions', style: { textAlign: 'center' } },
];
export const STORES_HEAD: TableHeader[] = [
  { title: 'Name', style: { flex: 3 } },
  { title: 'Items', style: { textAlign: 'center' } },
  { title: 'Actions', style: { textAlign: 'center' } },
];

export const USER_HEAD: TableHeader[] = [
  { title: 'Name', style: { flex: 1.5 } },
  { title: 'Phone', style: { flex: 2 } },
  { title: 'Role' },
  { title: 'Actions', style: { textAlign: 'center' } },
];

export const STORE_CONTAINS_PRODUCTS_HEAD: TableHeader[] = [
  { title: 'Product', style: { flex: 3 } },
  { title: 'Qty', style: { textAlign: 'center' } },
];

export const PRODUCTS_IN_STORE_HEAD: TableHeader[] = [
  { title: 'Store', style: { flex: 3 } },
  { title: 'Items', style: { textAlign: 'center' } },
];
