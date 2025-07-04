import { getAuthData, isTokenExpired, storeLocalData } from '~/utils/storage';
import { getRefreshToken } from '~/services/auth.service';
import { getCurrentUser } from '~/services/user.service';
import { useAuth } from '~/hook';
import useLoading from '~/hook/useLoading';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

const useAppContainer = () => {
  const { data: isAuthenticated } = useQuery({
    queryKey: ['isAuthenticated'],
    initialData: false,
    queryFn: () => validatingToken(),
  });
  const { login, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const { startPageLoading, stopPageLoading } = useLoading();

  const validatingToken = async () => {
    try {
      const { token, refreshToken: storedRefresh } = await getAuthData();

      if (!token || !storedRefresh) throw new Error('No tokens');

      let validToken = token as string;
      let newRefreshToken = storedRefresh as string;

      if (isTokenExpired(validToken)) {
        const refreshed = await getRefreshToken(newRefreshToken);

        await storeLocalData('token', refreshed.token);
        await storeLocalData('refreshToken', refreshed.refreshToken);
        validToken = refreshed.token;
        newRefreshToken = refreshed.refreshToken;
      }

      const user = await getCurrentUser();

      await login({ token: validToken, refreshToken: newRefreshToken, user });
      return true;
    } catch (error) {
      await logout();
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    startPageLoading();
  } else {
    stopPageLoading();
  }
  return {
    isAuthenticated,
  };
};
export default useAppContainer;
