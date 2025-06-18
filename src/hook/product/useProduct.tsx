import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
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
} from '~/validations/productValidation';
import { useMe } from '..';

const useProduct = () => {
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
  const [pageNo, setPageNo] = useState(1);
  const { userData } = useMe();

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setProductDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const {
    data: availableProducts,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['getProducts', pageNo, debouceSearch],
    queryFn: () => getProducts(String(pageNo), String(10), debouceSearch),
    enabled: !!pageNo,
    placeholderData: keepPreviousData,
  });

  const handlePageChange = () => {
    if (
      availableProducts?.pagination?.totalPages &&
      pageNo < availableProducts?.pagination?.totalPages
    ) {
      setPageNo(prev => prev + 1);
    }
  };

  const handleProduct = async () => {
    try {
      setFieldErrors(null);

      const validateData = {
        created_by: userData?._id,
        sku: productDetail?.sku,
        status: productDetail?.status,
        _id: productDetail?._id,
      };

      if (modals.addProduct) {
        await validateWithZod(addProductSchema, validateData);
        await createProductMutation.mutateAsync(validateData as TProduct);
        toggleModal('addProduct', false);
      } else if (modals.editProduct) {
        await validateWithZod(updateProductSchema, validateData);
        await updateProductMutation.mutateAsync(validateData as TProduct);
        toggleModal('editProduct', false);
      }

      setProductDetail({ sku: '' });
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
  const updateProductMutation = useMutation({
    mutationFn: updateProduct,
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
    setSearchProducts,
    searchProducts,
    toggleModal,
    modals,
    productDetail,
    fieldErrors,
    handleChange,
    handleProduct,
    handlePageChange,
    availableProducts,
    setFieldErrors,
    setProductDetail,
  };
};
export default useProduct;
