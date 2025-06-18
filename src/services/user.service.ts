import { TAccountUser, TGetUsersResponse } from '~/types/user.types';
import { axiosInstance } from './axios.service';
import { getTokenData } from '~/utils/storage';

export const getUsers = async (
  page: string,
  limit: string,
  q?: string,
): Promise<TGetUsersResponse> => {
  try {
    let url = `/users?page=${page}&limit=${limit}`;

    if (q) {
      url += `&q=${q}`;
    }

    const { data } = await axiosInstance.get(url);

    return data;
  } catch (error) {
    throw error;
  }
};

export const addUser = async (userData: TAccountUser) => {
  try {
    const { data } = await axiosInstance.post('/users/add', userData);

    return data;
  } catch (error) {
    throw error;
  }
};

export const updateUser = async (userData: TAccountUser) => {
  try {
    const { data } = await axiosInstance.put(
      `/users/${userData?._id}`,
      userData,
    );

    return data;
  } catch (error) {
    throw error;
  }
};

export const deleteUser = async (id: string) => {
  try {
    const { data } = await axiosInstance.delete(`/users/${id}`);

    return data;
  } catch (error) {
    throw error;
  }
};

export const getUserById = async (id: string) => {
  try {
    const { data } = await axiosInstance.get(`/users/${id}`);

    return data;
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    const userData = await getTokenData();

    const { data } = await axiosInstance.get(`/users/${userData?._id}`);

    return data?.user as TAccountUser;
  } catch (error) {
    throw error;
  }
};
