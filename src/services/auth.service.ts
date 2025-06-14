import { TSignIn } from '~/types/auth.types';
import { axiosInstance } from './axios.service';

export const signIn = async (userData: TSignIn) => {
  try {
    const { data } = await axiosInstance.post('/users/signin', userData);

    return data;
  } catch (error) {
    throw error;
  }
};
