import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { TUser } from '~/types/auth.types';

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
  const token = await getLocalData('token');
  if (!token) return null;

  const decoded = jwtDecode(token as string) as TUser;
  return decoded;
};

export const getAuthData = async () => {
  const token = await getLocalData('token');
  const refreshToken = await getLocalData('refreshToken');
  return { token, refreshToken };
};

export const isTokenExpired = (token: string) => {
  try {
    const decoded: any = jwtDecode(token);
    if (!decoded?.exp) return true;
    const now = Date.now() / 1000;
    return decoded.exp < now;
  } catch {
    return true;
  }
};
