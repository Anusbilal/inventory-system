import { useState } from 'react';

import { TAccountUser } from '~/types/user.types';
import useLoading from '../useLoading';
import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
} from '@tanstack/react-query';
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
import { addUserSchema, updateUserSchema } from '~/validations/user.schema';
import { validateWithZod } from '~/utils/error-handling';
import { useUserStore } from '~/stores/UserStore';
import { ACCESS } from '~/constants/accessData';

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

  const toggleModal = (key: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [key]: value }));
  };
  const { user, setUser, hasAccess } = useUserStore(store => store);

  const handleChange = (name: string, value: string) => {
    setUserDetail(prev => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors(prevErrors => {
      if (!prevErrors) return null;
      return {
        ...prevErrors,
        [name]: undefined,
      };
    });
  };

  const {
    data: availableUsers,
    isLoading,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['getUsers', debouceSearch],
    queryFn: ({ pageParam = 1 }) =>
      getUsers(String(pageParam), String(10), debouceSearch),
    enabled: hasAccess(ACCESS.VIEW_USERS),
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage?.next_page ?? undefined,
    placeholderData: keepPreviousData,
  });

  const handleResetFields = () => {
    setUserDetail({
      name: '',
      phone: '',
      role: '',
      password: '',
      email: '',
      access: [],
      _id: '',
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
        updateUserMutation.mutate(userDetail as TAccountUser);
      }
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TAccountUser);
    }
  };

  const handlePermissions = (permissions: string[]) => {
    if (permissions.length > 0) {
      if (modals?.addUser) {
        createUserMutation.mutate({
          ...userDetail,
          access: permissions,
        } as TAccountUser);
      } else {
        updateUserMutation.mutate({
          ...userDetail,
          access: permissions,
        } as TAccountUser);
      }
      toggleModal('userAccessModal', false);
    } else {
      Alert.alert('Failed', ERROR_MESSAGES.leastAccess);
    }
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
        Alert.alert('Success:', 'User created successfully');
        toggleModal('addUser', false);

        handleResetFields();
      }
    },
    onError: (error: TError) => {
      if (
        error.response.data.error &&
        typeof error.response.data.error === 'string'
      ) {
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
      if (data?.user) {
        refetch();

        if (user?._id === data?.user?._id) setUser(data?.user);

        toggleModal('editUser', false);

        Alert.alert('Success:', 'User updated successfully');
        handleResetFields();
      }
    },
    onError: (error: TError) => {
      if (
        error.response.data.error &&
        typeof error.response.data.error === 'string'
      ) {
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
        Alert.alert('Success:', 'User deleted successfully');
      }
    },
    onError: (error: TError) => {
      if (
        error.response.data.error &&
        typeof error.response.data.error === 'string'
      ) {
        Alert.alert('Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES?.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  if (
    isLoading ||
    deleteUserMutation?.isPending ||
    updateUserMutation?.isPending ||
    createUserMutation?.isPending ||
    isFetchingNextPage
  ) {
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
    availableUsers: availableUsers?.pages.flatMap(page => page.users),
    fetchNextPage,
    hasNextPage,
    handleResetFields,
    hasAccess,
  };
};
export default useUser;
