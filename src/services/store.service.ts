import {
  TGetProductsByStore,
  TGetStoresResponse,
  TStore,
} from '~/types/store.types';
import { axiosInstance } from './axios.service';

export const getStores = async (
  page: string,
  size: string,
  q?: string,
): Promise<TGetStoresResponse> => {
  let url = `/stores?page=${page}&size=${size}`;

  if (q) {
    url += `&q=${q}`;
  }

  const { data } = await axiosInstance.get(url);

  return data;
};

export const addStore = async (storeData: Partial<TStore>) => {
  const { data } = await axiosInstance.post('/stores', storeData);

  return data;
};

export const updateStore = async (storeData: Partial<TStore>) => {
  const { data } = await axiosInstance.put(`/stores`, {
    name: storeData?.name,
    _id: storeData?._id,
  });

  return data;
};

export const getProductsByStore = async (
  id: string,
): Promise<TGetProductsByStore> => {
  const { data } = await axiosInstance.get(`/stores/${id}/products`);

  return data;
};
