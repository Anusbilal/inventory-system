import { TAnalytics } from '~/types/analytics.types';
import { axiosInstance } from './axios.service';

export const getAnalytics = async (): Promise<TAnalytics> => {
  try {
    const { data } = await axiosInstance.get('/analytics');

    return data;
  } catch (error) {
    throw error;
  }
};
