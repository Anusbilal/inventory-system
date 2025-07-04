import { TManageInventory } from './manageInventory.types';
import { TProduct } from './product.types';

export type TActivityFilters = {
  startDate: Date;
  endDate: Date;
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
  activities: TGetActivities[];
};
