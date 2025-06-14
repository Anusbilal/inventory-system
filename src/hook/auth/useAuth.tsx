import { useQueryClient } from '@tanstack/react-query';
import { TToken } from '~/types/auth.types';
import { removeLocalData, storeLocalData } from '~/utils/storage';

const useAuth = () => {
  const queryClient = useQueryClient();

  const login = async (token: TToken) => {
    await storeLocalData('token', token);
    queryClient.setQueryData(['isAuthenticated'], true);
  };

  const logout = async () => {
    await removeLocalData('token');
    queryClient.setQueryData(['isAuthenticated'], false);
  };

  return { login, logout };
};

export default useAuth;
