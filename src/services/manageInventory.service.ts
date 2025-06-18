import { TAddInventory } from '~/types/manageInventory.types';
import { axiosInstance } from './axios.service';

export const addInventory = async (inventoryData: TAddInventory) => {
  try {
    console.log({ inventoryData });
    const { data } = await axiosInstance.post('/inventory/add', inventoryData);

    return data;
  } catch (error) {
    throw error;
  }
};
