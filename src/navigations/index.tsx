import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

import { LogoutModal, PageLoader } from '~/components';
import useAppContainer from '~/hook/useAppContainer';

export default function AppContainer() {
  const { isAuthenticated } = useAppContainer();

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
