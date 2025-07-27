import { TManageInventory } from './manageInventory.types';
import { TProduct } from './product.types';
import { TStore } from './store.types';

export type TActivityFilters = {
  startDate: Date;
  endDate: Date;
  store: Partial<TStore>;
  product_id: Partial<TProduct>;
};

export type TActivity = {
  inventory_log: Partial<TManageInventory>;
  product_id: Partial<TProduct>;
  createdAt: Date;
  updatedAt: Date;
  log: string;
};

export type TGetActivities = {
  activity: string;
  date_time: string;
};

export type TGetActivitiesResponse = {
  total_pages: number;
  total_rows: number;
  from: number;
  to: number;
  next_page: number;
  activities: TGetActivities[];
};
