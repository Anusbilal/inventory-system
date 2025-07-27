import { TStore } from './store.types';

export type TProduct = {
  sku: string;
  status: TProductStatus;
  quantity: string;
  created_by: string;
  createdAt: Date;
  updatedAt: Date;
  _id: string;
  product_id: string;
};

export enum TProductStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export type TGetProductsResponse = {
  total_pages: number;
  total_rows: number;
  from: number;
  to: number;
  next_page: number;
  products: TProduct[];
};

export type TGetStoresByProduct = {
  product: TProduct;
  stores: TStore[];
};
