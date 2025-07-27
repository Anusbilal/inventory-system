import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { getActivities } from '~/services/activity.service';
import { TActivityFilters } from '~/types/activity.types';
import useLoading from '../useLoading';
import { Alert } from 'react-native';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';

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

  const { startPageLoading, stopPageLoading } = useLoading();
  const [modals, setModals] = useState({
    filter: false,
    startDate: false,
    endDate: false,
    product: false,
    store: false,
  });
  const { hasAccess } = useUserStore(store => store);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const {
    data: availableActivities,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['getActivities', applyFilter],
    queryFn: ({ pageParam = 1 }) =>
      getActivities(
        String(pageParam),
        String(10),
        applyFilter?.store?._id,
        applyFilter?.product_id?._id,
        applyFilter?.startDate,
        applyFilter?.endDate,
      ),
    getNextPageParam: lastPage => lastPage?.next_page ?? undefined,
    initialPageParam: 1,
    enabled: hasAccess(ACCESS.VIEW_ACTIVITIES),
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

  if (isLoading || isFetchingNextPage) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    toggleModal,
    modals,
    filterDate,
    setFilterDate,
    availableActivities,
    handleApplyFilter,
    handleClearFilter,
    hasAccess,

    fetchNextPage,
    hasNextPage,
  };
};
export default useActivity;
