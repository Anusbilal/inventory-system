import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { TAddInventory, TManageInventory } from '~/types/manageInventory.types';
import { TRootStackParamList } from '~/types/screen.types';
import { useMutation } from '@tanstack/react-query';
import useLoading from '../useLoading';
import { addInventory } from '~/services/manageInventory.service';
import { TError } from '~/types/error.types';
import { Alert } from 'react-native';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { addInventorySchema } from '~/validations/inventory.schema';
import { validateManageInventoryWithZod } from '~/utils/error-handling';
import { useUserStore } from '~/stores/UserStore';
import { Tdata } from '~/components/modal/SelectModal';

const useManageInventory = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TRootStackParamList>>();
  const [manageInventoryDetail, setManageInventoryDetail] = useState<
    Partial<TManageInventory>
  >({
    store: { _id: '' },
  });
  const [fieldErrors, setFieldErrors] = useState<TManageInventory | null>(null);
  const { startLoading, startPageLoading, stopLoading, stopPageLoading } =
    useLoading();
  const { user, hasAccess } = useUserStore(store => store);
  const [selectingProductIndex, setSelectingProductIndex] = useState<
    number | null
  >(null);

  const [modals, setModals] = useState({
    selectProduct: false,
    selectStore: false,
    selectMultipleProduct: false,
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

      const payload: TAddInventory = {
        store: manageInventoryDetail.store?._id || '',
        created_by: user?._id!,
        reason: manageInventoryDetail.reason || '',
        products:
          manageInventoryDetail.products?.map(product => ({
            product_id: product.product_id?._id || '',
            quantity: Number(product.quantity),
            cost: product.cost ? Number(product.cost) : undefined,
          })) || [],
      };

      await validateManageInventoryWithZod(addInventorySchema, payload);

      addInventoryMutation.mutate(payload);
    } catch (validationErrors) {
      if (
        (validationErrors as { products: string }).products ===
        'At least one product is required'
      ) {
        Alert.alert(
          'Validation Error',
          (validationErrors as { products: string }).products,
        );
      }
      setFieldErrors(validationErrors as TManageInventory);
    }
  };

  const addInventoryMutation = useMutation({
    mutationFn: addInventory,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        setManageInventoryDetail({
          products: [
            {
              product_id: { _id: '' },
              quantity: '',
              unique_id: Date.now().toString() + Math.random().toString(36),
            },
          ],
          store: { _id: '' },
        });
        Alert.alert('Success', data?.message, [
          {
            text: 'Go Back',
            onPress: () => {
              navigation.goBack();
            },
            style: 'cancel',
          },
          {
            text: 'OK',
          },
        ]);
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

  const handleSelectMultipleProducts = (items: Tdata[]) => {
    const existingProductIds = new Set(
      manageInventoryDetail.products?.map(p => p.product_id._id),
    );

    const duplicates = items.filter(item => existingProductIds.has(item._id));

    const newProducts = items
      .filter(item => !existingProductIds.has(item._id))
      .map(item => ({
        product_id: { _id: item._id, sku: item.name },
        quantity: '',
        unique_id: Date.now().toString() + Math.random().toString(36),
      }));

    if (duplicates.length === items?.length) {
      Alert.alert(
        'Duplicate Products',
        `The following products are already added: ${duplicates
          .map(item => item.name)
          .join(', ')}.`,
      );
    }

    if (newProducts.length > 0) {
      setManageInventoryDetail(prev => ({
        ...prev,
        products: [...(prev.products || []), ...newProducts],
      }));
    }
  };

  const handleDeleteProduct = (index: number) => {
    setManageInventoryDetail(prev => ({
      ...prev,
      products: prev.products?.filter((_, i) => i !== index) || [],
    }));
  };

  const handleSelectSingleProduct = (item: Tdata) => {
    if (
      selectingProductIndex === null ||
      selectingProductIndex < 0 ||
      selectingProductIndex >= (manageInventoryDetail.products?.length || 0)
    ) {
      return;
    }

    const existingProductIds = new Set(
      manageInventoryDetail.products?.map(p => p.product_id._id),
    );

    const duplicate = existingProductIds.has(item._id);

    if (duplicate) {
      Alert.alert(
        'Duplicate Product',
        `The following product is already added: ${item?.name}.`,
      );
      return;
    }

    setManageInventoryDetail(prev => {
      const updatedProducts = [...(prev?.products || [])];
      updatedProducts[selectingProductIndex] = {
        ...updatedProducts[selectingProductIndex],
        product_id: { _id: item._id, sku: item.name },
      };
      return {
        ...prev,
        products: updatedProducts,
      };
    });

    setFieldErrors(prevErrors => {
      if (!prevErrors || !prevErrors.products) return prevErrors;
      const newErrors = [...prevErrors.products];
      newErrors[selectingProductIndex] = {
        ...newErrors[selectingProductIndex],
        product_id: { _id: '' },
      };
      return {
        ...prevErrors,
        products: newErrors,
      };
    });

    setSelectingProductIndex(null);
    toggleModal('selectProduct', false);
  };

  if (addInventoryMutation.isPending) {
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
    setManageInventoryDetail,
    setFieldErrors,
    hasAccess,
    handleDeleteProduct,
    handleSelectSingleProduct,
    selectingProductIndex,
    setSelectingProductIndex,
    handleSelectMultipleProducts,
  };
};
export default useManageInventory;
