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
  try {
    let url = `/stores?page=${page}&size=${size}`;

    if (q) {
      url += `&q=${q}`;
    }

    const { data } = await axiosInstance.get(url);

    return data;
  } catch (error) {
    throw error;
  }
};

export const addStore = async (storeData: Partial<TStore>) => {
  try {
    const { data } = await axiosInstance.post('/stores', storeData);

    return data;
  } catch (error) {
    throw error;
  }
};

export const updateStore = async (storeData: Partial<TStore>) => {
  try {
    const { data } = await axiosInstance.put(`/stores`, {
      name: storeData?.name,
      _id: storeData?._id,
    });

    return data;
  } catch (error) {
    throw error;
  }
};

export const getProductsByStore = async (
  id: string,
): Promise<TGetProductsByStore> => {
  try {
    const { data } = await axiosInstance.get(`/stores/${id}/products`);

    return data;
  } catch (error) {
    throw error;
  }
};
