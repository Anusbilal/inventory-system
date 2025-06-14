import axios from 'axios';
import { getLocalData } from '~/utils/storage';

//https://securehook.in/api
export const axiosInstance = axios.create({
  baseURL: 'http://192.168.100.7:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(async config => {
  const token = await getLocalData('token');

  if (token) {
    config.headers.Cookie = `token=${token}`;
  }
  return config;
});
