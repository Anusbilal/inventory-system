import { keepPreviousData, useQuery } from '@tanstack/react-query';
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
  });
  const [applyFilter, setApplyFilter] = useState<Partial<TActivityFilters>>({
    endDate: undefined,
    startDate: undefined,
  });
  const [pageNo, setPageNo] = useState(1);
  const { startPageLoading, stopPageLoading } = useLoading();
  const [modals, setModals] = useState({
    filter: false,
    startDate: false,
    endDate: false,
  });
  const { hasAccess } = useUserStore(store => store);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const { data: availableActivities, isLoading } = useQuery({
    queryKey: ['getActivities', pageNo, applyFilter],
    queryFn: () =>
      getActivities(
        String(pageNo),
        String(10),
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
    });
    setApplyFilter({
      endDate: undefined,
      startDate: undefined,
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

  if (isLoading) {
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
  };
};
export default useActivity;
