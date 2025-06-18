import { TProduct } from './product.types';
import { TStore } from './store.types';

export type TManageInventory = {
  store: Partial<TStore>;
  created_by: string;
  product_id: Partial<TProduct>;
  reason?: string;
  quantity: string;
};

export type TAddInventory = {
  store: string;
  created_by: string;
  product_id: string;
  reason?: string;
  quantity: number;
};
