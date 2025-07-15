import { TGetActivitiesResponse } from '~/types/activity.types';
import { axiosInstance } from './axios.service';

export const getActivities = async (
  page: string,
  size: string,
  store?: string,
  product_id?: string,
  from?: Date,
  to?: Date,
): Promise<TGetActivitiesResponse> => {
  try {
    let url = `/activities?page=${page}&size=${size}`;

    if (from && to) {
      url += `&from=${from}&to=${to}`;
    }

    if (store) {
      url += `&store=${store}`;
    }

    if (product_id) {
      url += `&product_id=${product_id}`;
    }

    const { data } = await axiosInstance.get(url);

    return data;
  } catch (error) {
    throw error;
  }
};
