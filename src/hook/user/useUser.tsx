import { useMemo, useState } from 'react';
import { USER_DATA } from '~/constants/tableData';
import { TAccountUser } from '~/types/user.types';

const useUser = () => {
  const [searchUsers, setSearchUsers] = useState('');
  const [userDetail, setUserDetail] = useState<Partial<TAccountUser>>({});
  const [fieldErrors, setFieldErrors] = useState<TAccountUser | null>(null);
  const [modals, setModals] = useState({
    addUser: false,
    editUser: false,
    userAccessModal: false,
    confirmationModal: false,
  });

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setUserDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUser = async () => {
    try {
      setFieldErrors(null);

      if (modals.addUser) toggleModal('userAccessModal', true);
      else if (modals.editUser) {
        setUserDetail({});
        toggleModal('editUser', false);
      }
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TAccountUser);
    }
  };

  const handlePermissions = (permissions: string[]) => {
    console.log({ permissions });
    toggleModal('userAccessModal', false);
    toggleModal('addUser', false);
  };

  const handleRemoveUser = () => {
    toggleModal('confirmationModal', false);
    toggleModal('editUser', false);
    setUserDetail({});
  };

  const filteredData = useMemo(() => {
    return USER_DATA?.filter(item =>
      item.name.toLowerCase().includes(searchUsers!.toLowerCase()),
    );
  }, [searchUsers]);

  return {
    setSearchUsers,
    searchUsers,
    filteredData,
    toggleModal,
    modals,
    userDetail,
    fieldErrors,
    handleChange,
    handleUser,
    setUserDetail,
    handlePermissions,
    handleRemoveUser,
  };
};
export default useUser;
