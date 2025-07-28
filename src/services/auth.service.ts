import { TSignIn } from '~/types/auth.types';
import { axiosInstance } from './axios.service';

export const signIn = async (userData: TSignIn) => {
  const { data } = await axiosInstance.post('/sign-in', userData);

  return data;
};

export const getRefreshToken = async (refreshToken: string) => {
  const { data } = await axiosInstance.post('/refresh-token', {
    refreshToken,
  });

  return data;
};
