import { TSignIn } from '~/types/auth.types';
import { axiosInstance } from './axios.service';

export const signIn = async (userData: TSignIn) => {
  try {
    const { data } = await axiosInstance.post('/sign-in', userData);

    return data;
  } catch (error) {
    throw error;
  }
};

export const getRefreshToken = async (refreshToken: string) => {
  try {
    const { data } = await axiosInstance.post('/refresh-token', {
      refreshToken,
    });

    return data;
  } catch (error) {
    throw error;
  }
};
