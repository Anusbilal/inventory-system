import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
} from '@tanstack/react-query';
import { useState } from 'react';
import { TStore } from '~/types/store.types';
import { useDebounce } from '../useDebounce';
import useLoading from '../useLoading';
import { addStore, getStores, updateStore } from '~/services/store.service';
import { addStoreSchema, updateStoreSchema } from '~/validations/store.schema';
import { validateWithZod } from '~/utils/error-handling';
import { TError } from '~/types/error.types';
import { Alert } from 'react-native';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TRootStackParamList } from '~/types/screen.types';
import { useNavigation } from '@react-navigation/native';

const useStore = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TRootStackParamList>>();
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
  const { hasAccess } = useUserStore(store => store);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setStoreDetail(prev => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors(prevErrors => {
      if (!prevErrors) return null;
      return {
        ...prevErrors,
        [name]: undefined,
      };
    });
  };

  const {
    data: availableStores,
    isLoading,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['getStores', debouceSearch],
    queryFn: ({ pageParam = 1 }) =>
      getStores(String(pageParam), String(10), debouceSearch),
    enabled: hasAccess(ACCESS.VIEW_STORES),
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage?.next_page ?? undefined,
    placeholderData: keepPreviousData,
  });

  const handleStore = async () => {
    try {
      setFieldErrors(null);

      if (modals.addStore) {
        await validateWithZod(addStoreSchema, storeDetail);
        createStoreMutation.mutate(storeDetail);
      } else if (modals.editStore) {
        await validateWithZod(updateStoreSchema, storeDetail);
        updateStoreMutation.mutate(storeDetail);
      }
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
        toggleModal('addStore', false);
        setStoreDetail({ name: '' });
      }
    },
    onError: (error: TError) => {
      if (
        error.response.data.error &&
        typeof error.response.data.error === 'string'
      ) {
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
        toggleModal('editStore', false);
        setStoreDetail({ name: '' });
      }
    },
    onError: (error: TError) => {
      if (
        error.response.data.error &&
        typeof error.response.data.error === 'string'
      ) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  if (
    isLoading ||
    createStoreMutation.isPending ||
    updateStoreMutation?.isPending ||
    isFetchingNextPage
  ) {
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
    fetchNextPage,
    hasNextPage,
    setStoreDetail,
    setFieldErrors,
    availableStores: availableStores?.pages.flatMap(page => page.stores),
    hasAccess,
    navigation,
  };
};
export default useStore;
