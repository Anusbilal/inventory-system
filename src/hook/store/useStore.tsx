import { useMemo, useState } from 'react';
import { STORES_DATA } from '~/constants/tableData';
import { TStore } from '~/types/store.types';

const useStore = () => {
  const [searchStores, setSearchStores] = useState('');
  const [storeDetail, setStoreDetail] = useState<Partial<TStore>>({});
  const [fieldErrors, setFieldErrors] = useState<TStore | null>(null);
  const [modals, setModals] = useState({
    addStore: false,
    editStore: false,
  });

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setStoreDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStore = async () => {
    try {
      setFieldErrors(null);

      if (modals.addStore) console.log({ storeDetail });
      else if (modals.editStore) console.log({ storeDetail });
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TStore);
    }
  };

  const filteredData = useMemo(() => {
    return STORES_DATA?.filter(item =>
      item.name.toLowerCase().includes(searchStores!.toLowerCase()),
    );
  }, [searchStores]);

  return {
    setSearchStores,
    searchStores,
    filteredData,
    toggleModal,
    modals,
    storeDetail,
    fieldErrors,
    handleChange,
    handleStore,
  };
};
export default useStore;
