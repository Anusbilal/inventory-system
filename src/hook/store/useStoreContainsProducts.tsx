import useLoading from '../useLoading';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';
import { getProductsByStore } from '~/services/store.service';
import { TRootStackParamList } from '~/types/screen.types';
import { RouteProp, useRoute } from '@react-navigation/native';

const useStoreContainsProducts = () => {
  const route =
    useRoute<RouteProp<TRootStackParamList, 'StoreContainsProducts'>>();

  const { store_id } = route.params;

  const { startPageLoading, stopPageLoading } = useLoading();

  const { hasAccess } = useUserStore(store => store);

  const { data, isLoading } = useQuery({
    queryKey: ['storeContainsProducts', store_id],
    queryFn: () => getProductsByStore(store_id),
    enabled: !!store_id && hasAccess(ACCESS.VIEW_STORES),
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    data,
    hasAccess,
  };
};
export default useStoreContainsProducts;
