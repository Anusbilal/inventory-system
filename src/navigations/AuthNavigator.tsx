import React from 'react';
import { SignIn } from '../screens';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TRootStackParamList } from '~/types/screen.types';

const Stack = createNativeStackNavigator<TRootStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SignIn" component={SignIn} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
