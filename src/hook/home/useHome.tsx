import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { TRootStackParamList } from '~/types/screen.types';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import useLoading from '../useLoading';
import { getAnalytics } from '~/services/analytics.service';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';

const useHome = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TRootStackParamList>>();

  const { startPageLoading, stopPageLoading } = useLoading();
  const { hasAccess } = useUserStore(store => store);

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

  if (isLoadingAnalytics) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    navigation,
    analytics,
    hasAccess,
  };
};
export default useHome;
