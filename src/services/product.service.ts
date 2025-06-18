import { TGetProductsResponse, TProduct } from '~/types/product.types';
import { axiosInstance } from './axios.service';

export const getProducts = async (
  page: string,
  limit: string,
  q?: string,
): Promise<TGetProductsResponse> => {
  try {
    let url = `/products?page=${page}&limit=${limit}`;

    if (q) {
      url += `&q=${q}`;
    }

    const { data } = await axiosInstance.get(url);

    return data;
  } catch (error) {
    throw error;
  }
};

export const addProduct = async (productData: TProduct) => {
  try {
    const { data } = await axiosInstance.post('/products/add', productData);

    return data;
  } catch (error) {
    throw error;
  }
};

export const updateProduct = async (productData: TProduct) => {
  try {
    const { data } = await axiosInstance.put(
      `/products/${productData?._id}`,
      productData,
    );

    return data;
  } catch (error) {
    throw error;
  }
};
