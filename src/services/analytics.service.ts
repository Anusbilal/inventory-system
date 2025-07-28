import { TAnalytics } from '~/types/analytics.types';
import { axiosInstance } from './axios.service';

export const getAnalytics = async (): Promise<TAnalytics> => {
  const { data } = await axiosInstance.get('/analytics');

  return data;
};
