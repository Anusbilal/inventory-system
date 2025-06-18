export type TProduct = {
  sku: string;
  status: TProductStatus;
  quantity: string;
  created_by: string;
  createdAt: Date;
  updatedAt: Date;
  _id: string;
};

export enum TProductStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export type TProductPagination = {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  pageSize: number;
};

export type TGetProductsResponse = {
  message: string;
  products: TProduct[];
  pagination: TProductPagination;
};
