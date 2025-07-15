import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { getActivities } from '~/services/activity.service';
import { TActivityFilters } from '~/types/activity.types';
import useLoading from '../useLoading';
import { Alert } from 'react-native';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';
import { useDebounce } from '../useDebounce';
import { getProducts } from '~/services/product.service';
import { TProductStatus } from '~/types/product.types';
import { getStores } from '~/services/store.service';

const useActivity = () => {
  const [filterDate, setFilterDate] = useState<Partial<TActivityFilters>>({
    endDate: undefined,
    startDate: undefined,
    product_id: { _id: '' },
    store: { _id: '' },
  });
  const [applyFilter, setApplyFilter] = useState<Partial<TActivityFilters>>({
    endDate: undefined,
    startDate: undefined,
    product_id: { _id: '' },
    store: { _id: '' },
  });
  const [pageNo, setPageNo] = useState(1);
  const { startPageLoading, stopPageLoading } = useLoading();
  const [modals, setModals] = useState({
    filter: false,
    startDate: false,
    endDate: false,
    product: false,
    store: false,
  });
  const [storePageNo, setStorePageNo] = useState(1);
  const [productPageNo, setProductPageNo] = useState(1);

  const { hasAccess } = useUserStore(store => store);
  const [searchProduct, setSearchProduct] = useState('');
  const [searchStore, setSearchStore] = useState('');
  const debouceProductSearch = useDebounce(searchProduct);
  const debouceStoreSearch = useDebounce(searchStore);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const { data: availableActivities, isLoading } = useQuery({
    queryKey: ['getActivities', pageNo, applyFilter],
    queryFn: () =>
      getActivities(
        String(pageNo),
        String(10),
        applyFilter?.store?._id!,
        applyFilter?.product_id?._id!,
        applyFilter?.startDate,
        applyFilter?.endDate,
      ),
    enabled: !!pageNo && hasAccess(ACCESS.VIEW_ACTIVITIES),
    placeholderData: keepPreviousData,
  });

  const handleApplyFilter = () => {
    if (filterDate?.startDate && filterDate?.endDate) {
      setApplyFilter(filterDate);
      toggleModal('filter', false);
    } else {
      Alert.alert(
        'Missing required fields',
        'Start and end date fields are required.',
      );
    }
  };
  const handleClearFilter = () => {
    setFilterDate({
      endDate: undefined,
      startDate: undefined,
      product_id: { _id: '' },
      store: { _id: '' },
    });
    setApplyFilter({
      endDate: undefined,
      startDate: undefined,
      product_id: { _id: '' },
      store: { _id: '' },
    });
  };

  const handlePageChange = () => {
    if (
      availableActivities?.total_pages &&
      pageNo < availableActivities?.total_pages
    ) {
      setPageNo(prev => prev + 1);
    }
  };

  const { data: availableProducts, isLoading: isLoadingProducts } = useQuery({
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
      !!productPageNo && !!modals?.product && hasAccess(ACCESS.VIEW_PRODUCTS),
    placeholderData: keepPreviousData,
  });

  const { data: availableStores, isLoading: isLoadingStores } = useQuery({
    queryKey: ['manageInventory/getStores', storePageNo, debouceStoreSearch],
    queryFn: () =>
      getStores(String(storePageNo), String(10), debouceStoreSearch),
    enabled: !!storePageNo && !!modals?.store && hasAccess(ACCESS.VIEW_STORES),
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

  if (isLoading || isLoadingProducts || isLoadingStores) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    toggleModal,
    modals,
    filterDate,
    setFilterDate,
    handlePageChange,
    availableActivities,
    handleApplyFilter,
    handleClearFilter,
    hasAccess,
    setSearchProduct,
    setSearchStore,
    handleStorePageChange,
    handleProductPageChange,
    availableProducts: availableProducts?.products,
    availableStores: availableStores?.stores,
    searchProduct,
    searchStore,
  };
};
export default useActivity;
