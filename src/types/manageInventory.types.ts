import { TProduct } from './product.types';
import { TStore } from './store.types';

export type TManageInventory = {
  store: Partial<TStore>;
  created_by: string;
  products: TInventoryProduct[];
  reason?: string;
};

export type TInventoryProduct = {
  product_id: Partial<TProduct>;
  quantity: string;
  cost?: string;
  unique_id: string;
};

export type TAddInventory = {
  store: string;
  created_by: string;
  reason: string;
  products: {
    product_id: string;
    quantity: number;
    cost?: number;
  }[];
};
