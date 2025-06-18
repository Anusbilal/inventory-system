import { useState } from 'react';

import { TAccountUser } from '~/types/user.types';
import useLoading from '../useLoading';
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import { useDebounce } from '../useDebounce';
import {
  addUser,
  deleteUser,
  getUsers,
  updateUser,
} from '~/services/user.service';
import { TError } from '~/types/error.types';
import { Alert } from 'react-native';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { addUserSchema, updateUserSchema } from '~/validations/userValidation';
import { validateWithZod } from '~/utils/error-handling';

const useUser = () => {
  const [searchUsers, setSearchUsers] = useState('');
  const debouceSearch = useDebounce(searchUsers);
  const [userDetail, setUserDetail] = useState<Partial<TAccountUser>>({
    name: '',
    phone: '',
    role: '',
    password: '',
    email: '',
  });
  const [fieldErrors, setFieldErrors] = useState<TAccountUser | null>(null);
  const [modals, setModals] = useState({
    addUser: false,
    editUser: false,
    userAccessModal: false,
    confirmationModal: false,
  });
  const { startLoading, startPageLoading, stopLoading, stopPageLoading } =
    useLoading();
  const [pageNo, setPageNo] = useState(1);

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (name: string, value: string) => {
    setUserDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const {
    data: availableUsers,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['getUsers', pageNo, debouceSearch],
    queryFn: () => getUsers(String(pageNo), String(10), debouceSearch),
    enabled: !!pageNo,
    placeholderData: keepPreviousData,
  });

  const handlePageChange = () => {
    if (
      availableUsers?.pagination?.totalPages &&
      pageNo < availableUsers?.pagination?.totalPages
    ) {
      setPageNo(prev => prev + 1);
    }
  };

  const handleResetFields = () => {
    setUserDetail({
      name: '',
      phone: '',
      role: '',
      password: '',
      email: '',
    });
    setFieldErrors(null);
  };

  const handleUser = async () => {
    try {
      setFieldErrors(null);

      if (modals.addUser) {
        await validateWithZod(addUserSchema, userDetail);

        toggleModal('userAccessModal', true);
      } else if (modals.editUser) {
        await validateWithZod(updateUserSchema, userDetail);
        await updateUserMutation.mutateAsync(userDetail as TAccountUser);

        handleResetFields();
        toggleModal('editUser', false);
      }
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TAccountUser);
    }
  };

  const handlePermissions = (permissions: string[]) => {
    if (modals?.addUser) {
      createUserMutation.mutate({
        ...userDetail,
        access: permissions,
      } as TAccountUser);

      toggleModal('addUser', false);
    } else {
      updateUserMutation.mutate({
        ...userDetail,
        access: permissions,
      } as TAccountUser);

      toggleModal('editUser', false);
    }
    handleResetFields();
    toggleModal('userAccessModal', false);
  };

  const handleRemoveUser = () => {
    if (userDetail?._id) {
      deleteUserMutation.mutate(userDetail?._id);
    }

    toggleModal('confirmationModal', false);
    toggleModal('editUser', false);
    handleResetFields();
  };

  const createUserMutation = useMutation({
    mutationFn: addUser,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
        Alert.alert('Success:', data.message || 'User created successfully');
      }
    },
    onError: (error: TError) => {
      if (error.response.data.error) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  const updateUserMutation = useMutation({
    mutationFn: updateUser,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
        Alert.alert('Success:', data.message || 'User updated successfully');
      }
    },
    onError: (error: TError) => {
      if (error.response.data.error) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  const deleteUserMutation = useMutation({
    mutationFn: deleteUser,
    onMutate: startLoading,
    onSuccess: data => {
      if (data) {
        refetch();
        Alert.alert('Success:', data.message || 'User deleted successfully');
      }
    },
    onError: (error: TError) => {
      if (error.response.data.error) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  if (isLoading) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return {
    setSearchUsers,
    searchUsers,
    toggleModal,
    modals,
    userDetail,
    fieldErrors,
    handleChange,
    handleUser,
    setUserDetail,
    handlePermissions,
    handleRemoveUser,
    availableUsers,
    handlePageChange,
    handleResetFields,
  };
};
export default useUser;
