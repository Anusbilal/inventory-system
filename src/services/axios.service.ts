import axios from 'axios';
import { getLocalData } from '~/utils/storage';

//https://wideinventory.netlify.app/api // previous deploy url
//https://wide-inventory.netlify.app/api // new deploy url
//http://192.168.100.7:4000/api
export const axiosInstance = axios.create({
  baseURL: 'https://wide-inventory.netlify.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(async config => {
  const token = await getLocalData<{ token: string }>('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
