import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { TStore } from '~/types/store.types';
import { useDebounce } from '../useDebounce';
import useLoading from '../useLoading';
import { addStore, getStores, updateStore } from '~/services/store.service';
import {
  addStoreSchema,
  updateStoreSchema,
} from '~/validations/storeValidation';
import { validateWithZod } from '~/utils/error-handling';
import { TError } from '~/types/error.types';
import { Alert } from 'react-native';
import { ERROR_MESSAGES } from '~/constants/alertMessages';

const useStore = () => {
  const [searchStores, setSearchStores] = useState('');
  const debouceSearch = useDebounce(searchStores);
  const [storeDetail, setStoreDetail] = useState<Partial<TStore>>({
    name: '',
  });
  const [fieldErrors, setFieldErrors] = useState<TStore | null>(null);
  const [modals, setModals] = useState({
    addStore: false,
    editStore: false,
  });
  const { startLoading, startPageLoading, stopLoading, stopPageLoading } =
    useLoading();
  const [pageNo, setPageNo] = useState(1);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setStoreDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const {
    data: availableStores,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['getStores', pageNo, debouceSearch],
    queryFn: () => getStores(String(pageNo), String(10), debouceSearch),
    enabled: !!pageNo,
    placeholderData: keepPreviousData,
  });

  const handlePageChange = () => {
    if (
      availableStores?.pagination?.totalPages &&
      pageNo < availableStores?.pagination?.totalPages
    ) {
      setPageNo(prev => prev + 1);
    }
  };

  const handleStore = async () => {
    try {
      setFieldErrors(null);

      if (modals.addStore) {
        await validateWithZod(addStoreSchema, storeDetail);
        await createStoreMutation.mutateAsync(storeDetail);
        toggleModal('addStore', false);
      } else if (modals.editStore) {
        await validateWithZod(updateStoreSchema, storeDetail);
        await updateStoreMutation.mutateAsync(storeDetail);
        toggleModal('editStore', false);
      }

      setStoreDetail({ name: '' });
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TStore);
    }
  };

  const createStoreMutation = useMutation({
    mutationFn: addStore,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
      }
    },
    onError: (error: TError) => {
      if (error.response.data.error) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });
  const updateStoreMutation = useMutation({
    mutationFn: updateStore,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
      }
    },
    onError: (error: TError) => {
      if (error.response.data.error) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  if (isLoading) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    setSearchStores,
    searchStores,
    toggleModal,
    modals,
    storeDetail,
    fieldErrors,
    handleChange,
    handleStore,
    handlePageChange,
    setStoreDetail,
    setFieldErrors,
    availableStores,
  };
};
export default useStore;
