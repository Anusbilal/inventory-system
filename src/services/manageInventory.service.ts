import { TAddInventory } from '~/types/manageInventory.types';
import { axiosInstance } from './axios.service';

export const addInventory = async (inventoryData: TAddInventory) => {
  const { data } = await axiosInstance.post('/inventory', inventoryData);
  return data;
};
