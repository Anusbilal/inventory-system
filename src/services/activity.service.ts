import { TGetActivitiesResponse } from '~/types/activity.types';
import { axiosInstance } from './axios.service';

export const getActivities = async (
  page: string,
  size: string,
  from?: Date,
  to?: Date,
): Promise<TGetActivitiesResponse> => {
  try {
    let url = `/activities?page=${page}&size=${size}`;

    if (from && to) {
      url += `&from=${from}&to=${to}`;
    }

    const { data } = await axiosInstance.get(url);

    return data;
  } catch (error) {
    throw error;
  }
};
