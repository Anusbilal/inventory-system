import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useQuery } from '@tanstack/react-query';
import { LogoutModal, PageLoader } from '~/components';
import { getLocalData } from '~/utils/storage';

export default function AppContainer() {
  const { data: isAuthenticated } = useQuery({
    queryKey: ['isAuthenticated'],
    initialData: false,
    queryFn: () => getLocalData('token'),
  });

  return (
    <SafeAreaProvider>
      <PageLoader />
      <LogoutModal />
      <NavigationContainer>
        {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
