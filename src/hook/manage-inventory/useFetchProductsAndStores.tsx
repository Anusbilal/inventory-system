import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { ACCESS } from '~/constants/accessData';
import { getProducts } from '~/services/product.service';
import { getStores } from '~/services/store.service';
import { TProductStatus } from '~/types/product.types';
import useLoading from '../useLoading';
import { useState } from 'react';
import { useDebounce } from '../useDebounce';
import { useUserStore } from '~/stores/UserStore';

const useFetchProductsAndStores = (
  isProductFetchingEnabled?: boolean,
  isStoreFetchingEnabled?: boolean,
) => {
  const { startPageLoading, stopPageLoading } = useLoading();
  const { hasAccess } = useUserStore(store => store);
  const [searchProduct, setSearchProduct] = useState('');
  const [searchStore, setSearchStore] = useState('');
  const debouceProductSearch = useDebounce(searchProduct);
  const debouceStoreSearch = useDebounce(searchStore);

  const {
    data: availableProducts,
    isLoading: isLoadingProducts,
    fetchNextPage: fetchProductsNextPage,
    hasNextPage: hasProductNextPage,
    isFetchingNextPage: isFetchingProductsNextPage,
  } = useInfiniteQuery({
    queryKey: ['manageInventory/getProducts', debouceProductSearch],
    queryFn: ({ pageParam = 1 }) =>
      getProducts(
        String(pageParam),
        String(10),
        debouceProductSearch,
        TProductStatus.ACTIVE,
      ),
    enabled: isProductFetchingEnabled && hasAccess(ACCESS.VIEW_PRODUCTS),
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage?.next_page ?? undefined,
    placeholderData: keepPreviousData,
  });

  const {
    data: availableStores,
    isLoading: isLoadingStores,
    fetchNextPage: fetchStoresNextPage,
    hasNextPage: hasStoreNextPage,
    isFetchingNextPage: isFetchingStoresNextPage,
  } = useInfiniteQuery({
    queryKey: ['manageInventory/getStores', debouceStoreSearch],
    queryFn: ({ pageParam = 1 }) =>
      getStores(String(pageParam), String(10), debouceStoreSearch),
    enabled: isStoreFetchingEnabled && hasAccess(ACCESS.VIEW_STORES),
    getNextPageParam: lastPage => lastPage?.next_page ?? undefined,
    initialPageParam: 1,
    placeholderData: keepPreviousData,
  });

  if (
    isLoadingStores ||
    isLoadingProducts ||
    isFetchingProductsNextPage ||
    isFetchingStoresNextPage
  ) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    searchProduct,
    setSearchProduct,
    searchStore,
    setSearchStore,
    fetchStoresNextPage,
    hasStoreNextPage,
    fetchProductsNextPage,
    hasProductNextPage,
    availableProducts: availableProducts?.pages.flatMap(page => page.products),
    availableStores: availableStores?.pages.flatMap(page => page.stores),
  };
};
export default useFetchProductsAndStores;
