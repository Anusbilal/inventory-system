import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { TManageInventory } from '~/types/manageInventory.types';
import { TRootStackParamList } from '~/types/screen.types';

const useHome = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TRootStackParamList>>();
  const [manageInventoryDetail, setManageInventoryDetail] = useState<
    Partial<TManageInventory>
  >({});
  const [fieldErrors, setFieldErrors] = useState<TManageInventory | null>(null);
  const [searchProduct, setSearchProduct] = useState('');
  const [searchStore, setSearchStore] = useState('');

  const [modals, setModals] = useState({
    manageInventory: false,
    selectProduct: false,
    selectStore: false,
  });

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setManageInventoryDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleManageInventory = async () => {
    try {
      setFieldErrors(null);

      console.log({ manageInventoryDetail });
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TManageInventory);
    }
  };

  return {
    manageInventoryDetail,
    fieldErrors,
    handleChange,
    handleManageInventory,
    toggleModal,
    modals,
    searchProduct,
    setSearchProduct,
    searchStore,
    setSearchStore,
    navigation,
  };
};
export default useHome;
