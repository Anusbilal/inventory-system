import useLoading from '../useLoading';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';
import { TRootStackParamList } from '~/types/screen.types';
import { RouteProp, useRoute } from '@react-navigation/native';
import { getStoresByProduct } from '~/services/product.service';

const useProductInStores = () => {
  const route = useRoute<RouteProp<TRootStackParamList, 'ProductInStores'>>();

  const { product_id } = route.params;

  const { startPageLoading, stopPageLoading } = useLoading();

  const { hasAccess } = useUserStore(store => store);

  const { data, isLoading } = useQuery({
    queryKey: ['productInStores', product_id],
    queryFn: () => getStoresByProduct(product_id),
    enabled: !!product_id && hasAccess(ACCESS.VIEW_PRODUCTS),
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
export default useProductInStores;
