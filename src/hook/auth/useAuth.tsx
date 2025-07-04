import { useQueryClient } from '@tanstack/react-query';
import { useUserStore } from '~/stores/UserStore';
import { TLoginResponse } from '~/types/auth.types';
import { removeLocalData, storeLocalData } from '~/utils/storage';

const useAuth = () => {
  const queryClient = useQueryClient();

  const { setUser } = useUserStore();

  const login = async ({ refreshToken, token, user }: TLoginResponse) => {
    await storeLocalData('token', token);
    await storeLocalData('refreshToken', refreshToken);
    setUser(user);

    queryClient.setQueryData(['isAuthenticated'], true);
  };

  const logout = async () => {
    await removeLocalData('token');
    await removeLocalData('refreshToken');
    setUser(null);
    queryClient.setQueryData(['isAuthenticated'], false);
  };

  return { login, logout };
};

export default useAuth;
