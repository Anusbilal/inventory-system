import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { TTokendData } from '~/types/auth.types';

export const storeLocalData = async <T = unknown>(key: string, value: T) => {
  if (!key) return null;

  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    throw e;
  }
};

export const getLocalData = async <T = unknown>(
  key: string,
): Promise<T | null> => {
  if (!key) return null;

  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    throw e;
  }
};

export const removeLocalData = async (key: string) => {
  if (!key) return null;

  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    throw e;
  }
};

export const getTokenData = async () => {
  const data = await getLocalData<{ token?: string }>('token');
  if (!data?.token) return null;

  const decoded = jwtDecode(data.token) as TTokendData;
  return decoded?.user;
};
