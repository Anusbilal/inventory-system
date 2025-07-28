import {
  TGetProductsResponse,
  TGetStoresByProduct,
  TProduct,
  TProductStatus,
} from '~/types/product.types';
import { axiosInstance } from './axios.service';

export const getProducts = async (
  page: string,
  size: string,
  q?: string,
  status?: TProductStatus,
): Promise<TGetProductsResponse> => {
  let url = `/products?page=${page}&size=${size}`;

  if (q) {
    url += `&q=${q}`;
  }
  if (status) {
    url += `&status=${status}`;
  }

  const { data } = await axiosInstance.get(url);

  return data;
};

export const addProduct = async (productData: TProduct) => {
  const { data } = await axiosInstance.post('/products', productData);

  return data;
};

export const updateProduct = async (productData: TProduct) => {
  const { data } = await axiosInstance.put(`/products`, productData);

  return data;
};

export const getStoresByProduct = async (
  id: string,
): Promise<TGetStoresByProduct> => {
  const { data } = await axiosInstance.get(`/products/${id}/stores`);

  return data;
};
