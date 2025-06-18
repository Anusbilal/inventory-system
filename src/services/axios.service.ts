import axios from 'axios';
import { getLocalData } from '~/utils/storage';

//https://wideinventory.netlify.app/api
//http://192.168.100.7:4000/api
export const axiosInstance = axios.create({
  baseURL: 'http://192.168.100.7:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(async config => {
  const data = await getLocalData<{ token: string }>('token');

  if (data?.token) {
    config.headers.Authorization = `Bearer ${data?.token}`;
  }
  return config;
});
