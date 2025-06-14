import { useState } from 'react';
import { TActivityFilters } from '~/types/activity.types';

const useActivity = () => {
  const [filterDate, setFilterDate] = useState<Partial<TActivityFilters>>({
    endDate: undefined,
    startDate: undefined,
  });

  const [modals, setModals] = useState({
    filter: false,
    startDate: false,
    endDate: false,
  });

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  return {
    toggleModal,
    modals,
    filterDate,
    setFilterDate,
  };
};
export default useActivity;
