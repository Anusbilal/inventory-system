export type TStore = {
  name: string;
  items_quantity: number;
  createdAt: Date;
  updatedAt: Date;
  _id: string;
};

export type TStorePagination = {
  total: number;
  page: number;
  size: number;
  totalPages: number;
};

export type TGetStoresResponse = {
  stores: TStore[];
  pagination: TStorePagination;
};
