import { TProduct } from './product.types';

export type TStore = {
  name: string;
  items_quantity: number;
  createdAt: Date;
  updatedAt: Date;
  _id: string;
  store_id: string;
};

export type TGetStoresResponse = {
  total_pages: number;
  total_rows: number;
  from: number;
  to: number;
  stores: TStore[];
  next_page: number;
};

export type TGetProductsByStore = {
  store: TStore;
  products: TProduct[];
};
