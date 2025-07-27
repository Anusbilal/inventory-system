import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
} from '@tanstack/react-query';
import { useState } from 'react';
import { TProduct, TProductStatus } from '~/types/product.types';
import { useDebounce } from '../useDebounce';
import {
  addProduct,
  getProducts,
  updateProduct,
} from '~/services/product.service';
import useLoading from '../useLoading';
import { TError } from '~/types/error.types';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { Alert } from 'react-native';
import { validateWithZod } from '~/utils/error-handling';
import {
  addProductSchema,
  updateProductSchema,
} from '~/validations/product.schema';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TRootStackParamList } from '~/types/screen.types';

const useProduct = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TRootStackParamList>>();
  const [searchProducts, setSearchProducts] = useState('');
  const debouceSearch = useDebounce(searchProducts);
  const [productDetail, setProductDetail] = useState<Partial<TProduct>>({
    status: TProductStatus.ACTIVE,
    sku: '',
  });
  const [fieldErrors, setFieldErrors] = useState<TProduct | null>(null);
  const [modals, setModals] = useState({
    addProduct: false,
    editProduct: false,
    selectStatus: false,
  });
  const { startLoading, startPageLoading, stopLoading, stopPageLoading } =
    useLoading();
  const { user, hasAccess } = useUserStore(store => store);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: any) => {
    setProductDetail(prev => ({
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
    data: availableProducts,
    isLoading,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['getProducts', debouceSearch],
    queryFn: ({ pageParam = 1 }) =>
      getProducts(String(pageParam), String(10), debouceSearch),
    enabled: hasAccess(ACCESS.VIEW_PRODUCTS),
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage?.next_page ?? undefined,
    placeholderData: keepPreviousData,
  });

  const handleProduct = async () => {
    try {
      setFieldErrors(null);

      const validateData = {
        created_by: user?._id,
        sku: productDetail?.sku,
        status: productDetail?.status,
        _id: productDetail?._id,
      };

      if (modals.addProduct) {
        await validateWithZod(addProductSchema, validateData);
        createProductMutation.mutate(validateData as TProduct);
      } else if (modals.editProduct) {
        await validateWithZod(updateProductSchema, validateData);
        updateProductMutation.mutate(validateData as TProduct);
      }
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TProduct);
    }
  };

  const createProductMutation = useMutation({
    mutationFn: addProduct,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
        toggleModal('addProduct', false);
        setProductDetail({
          status: TProductStatus.ACTIVE,
          sku: '',
        });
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
  const updateProductMutation = useMutation({
    mutationFn: updateProduct,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
        toggleModal('editProduct', false);

        setProductDetail({
          status: TProductStatus.ACTIVE,
          sku: '',
        });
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
    createProductMutation.isPending ||
    updateProductMutation?.isPending ||
    isFetchingNextPage
  ) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    setSearchProducts,
    searchProducts,
    toggleModal,
    modals,
    productDetail,
    fieldErrors,
    handleChange,
    handleProduct,
    fetchNextPage,
    hasNextPage,
    availableProducts: availableProducts?.pages.flatMap(page => page.products),
    setFieldErrors,
    setProductDetail,
    hasAccess,
    navigation,
  };
};
export default useProduct;
