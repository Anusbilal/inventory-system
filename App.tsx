import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React, { useEffect } from 'react';
import AppContainer from '~/navigations';
import './gesture-handler';
import BootSplash from 'react-native-bootsplash';
const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    BootSplash.hide({ fade: true });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppContainer />
    </QueryClientProvider>
  );
};

export default App;
