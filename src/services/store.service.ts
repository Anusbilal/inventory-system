import { TGetStoresResponse, TStore } from '~/types/store.types';
import { axiosInstance } from './axios.service';

export const getStores = async (
  page: string,
  size: string,
  q?: string,
): Promise<TGetStoresResponse> => {
  try {
    let url = `/store?page=${page}&size=${size}`;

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
    const { data } = await axiosInstance.post('/store/add', {
      name: storeData?.name,
    });

    return data;
  } catch (error) {
    throw error;
  }
};

export const updateStore = async (storeData: Partial<TStore>) => {
  try {
    const { data } = await axiosInstance.put(`/store/${storeData?._id}`, {
      name: storeData?.name,
    });

    return data;
  } catch (error) {
    throw error;
  }
};
