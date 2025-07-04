import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { TAddInventory, TManageInventory } from '~/types/manageInventory.types';
import { TRootStackParamList } from '~/types/screen.types';
import { useDebounce } from '../useDebounce';
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import { getProducts } from '~/services/product.service';
import { getStores } from '~/services/store.service';
import useLoading from '../useLoading';
import { addInventory } from '~/services/manageInventory.service';
import { TError } from '~/types/error.types';
import { Alert } from 'react-native';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { addInventorySchema } from '~/validations/inventory.schema';
import { validateWithZod } from '~/utils/error-handling';
import { getAnalytics } from '~/services/analytics.service';
import { TProductStatus } from '~/types/product.types';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';

const useHome = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TRootStackParamList>>();
  const [manageInventoryDetail, setManageInventoryDetail] = useState<
    Partial<TManageInventory>
  >({
    product_id: { _id: '' },
    store: { _id: '' },
    quantity: '',
  });
  const [fieldErrors, setFieldErrors] = useState<TManageInventory | null>(null);
  const [searchProduct, setSearchProduct] = useState('');
  const [searchStore, setSearchStore] = useState('');
  const debouceProductSearch = useDebounce(searchProduct);
  const debouceStoreSearch = useDebounce(searchStore);
  const [storePageNo, setStorePageNo] = useState(1);
  const [productPageNo, setProductPageNo] = useState(1);
  const { startLoading, startPageLoading, stopLoading, stopPageLoading } =
    useLoading();
  const { user, hasAccess } = useUserStore(store => store);

  const [modals, setModals] = useState({
    manageInventory: false,
    selectProduct: false,
    selectStore: false,
  });

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: any) => {
    setManageInventoryDetail(prev => ({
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

  const handleManageInventory = async () => {
    try {
      setFieldErrors(null);

      const validateData: TAddInventory = {
        ...manageInventoryDetail,
        product_id: manageInventoryDetail?.product_id?._id!,
        store: manageInventoryDetail.store?._id!,
        created_by: user?._id!,
        quantity: Number(manageInventoryDetail?.quantity),
      };

      await validateWithZod(addInventorySchema, validateData);

      addInventoryMutation.mutate(validateData);
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TManageInventory);
    }
  };

  const {
    data: analytics,
    isLoading: isLoadingAnalytics,
    refetch: refetchAnalytics,
  } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => getAnalytics(),
    placeholderData: keepPreviousData,
    enabled: hasAccess(ACCESS.VIEW_ANALYTICS),
  });

  useFocusEffect(
    useCallback(() => {
      refetchAnalytics();
    }, [refetchAnalytics]),
  );

  const {
    data: availableProducts,
    isLoading: isLoadingProducts,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: [
      'manageInventory/getProducts',
      storePageNo,
      debouceProductSearch,
    ],
    queryFn: () =>
      getProducts(
        String(productPageNo),
        String(10),
        debouceProductSearch,
        TProductStatus.ACTIVE,
      ),
    enabled:
      !!productPageNo &&
      !!modals?.selectProduct &&
      hasAccess(ACCESS.VIEW_PRODUCTS),
    placeholderData: keepPreviousData,
  });

  const {
    data: availableStores,
    isLoading: isLoadingStores,
    refetch: refetchStores,
  } = useQuery({
    queryKey: ['manageInventory/getStores', storePageNo, debouceStoreSearch],
    queryFn: () =>
      getStores(String(storePageNo), String(10), debouceStoreSearch),
    enabled:
      !!storePageNo && !!modals?.selectStore && hasAccess(ACCESS.VIEW_STORES),
    placeholderData: keepPreviousData,
  });

  const handleStorePageChange = () => {
    if (
      availableStores?.total_pages &&
      storePageNo < availableStores?.total_pages
    ) {
      setStorePageNo(prev => prev + 1);
    }
  };
  const handleProductPageChange = () => {
    if (
      availableProducts?.total_pages &&
      productPageNo < availableProducts?.total_pages
    ) {
      setProductPageNo(prev => prev + 1);
    }
  };

  const addInventoryMutation = useMutation({
    mutationFn: addInventory,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetchProducts();
        refetchStores();
        refetchAnalytics();
        toggleModal('manageInventory', false);
        setManageInventoryDetail({
          product_id: { _id: '' },
          store: { _id: '' },
          quantity: '',
        });
        Alert.alert('Success:', 'Inventory Added Successfully');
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
    isLoadingStores ||
    isLoadingProducts ||
    isLoadingAnalytics ||
    addInventoryMutation.isPending
  ) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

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
    handleStorePageChange,
    handleProductPageChange,
    availableProducts: availableProducts?.products,
    availableStores: availableStores?.stores,
    setManageInventoryDetail,
    setFieldErrors,
    analytics,
    hasAccess,
  };
};
export default useHome;
