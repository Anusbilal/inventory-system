import { TAccountUser, TGetUsersResponse } from '~/types/user.types';
import { axiosInstance } from './axios.service';
import { getTokenData } from '~/utils/storage';

export const getUsers = async (
  page: string,
  size: string,
  q?: string,
): Promise<TGetUsersResponse> => {
  let url = `/users?page=${page}&size=${size}`;

  if (q) {
    url += `&q=${q}`;
  }

  const { data } = await axiosInstance.get(url);

  return data;
};

export const addUser = async (userData: TAccountUser) => {
  const { data } = await axiosInstance.post('/users', userData);

  return data;
};

export const updateUser = async (userData: TAccountUser) => {
  const { data } = await axiosInstance.put(`/users`, userData);

  return data;
};

export const deleteUser = async (id: string) => {
  const { data } = await axiosInstance.delete(`/users/${id}`);

  return data;
};

export const getUserById = async (id: string) => {
  const { data } = await axiosInstance.get(`/users/${id}`);

  return data;
};

export const getCurrentUser = async () => {
  const userData = await getTokenData();

  const { data } = await axiosInstance.get(`/users/${userData?.user?._id}`);

  return data?.user as TAccountUser;
};
