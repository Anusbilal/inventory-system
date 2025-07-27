import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  Home,
  Activities,
  Products,
  Stores,
  Users,
  Account,
  StoreContainsProducts,
  ProductInStores,
  ManageInventory,
} from '../screens';
import CustomDrawer from '~/components/drawers/CustomDrawer';
import {
  TRootStackParamList,
  TRootDrawerParamList,
} from '~/types/screen.types';
import { COLORS } from '~/constants';

const Stack = createNativeStackNavigator<TRootStackParamList>();
const Drawer = createDrawerNavigator<TRootDrawerParamList>();

const StackNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Activities" component={Activities} />
    <Stack.Screen name="Products" component={Products} />
    <Stack.Screen name="Stores" component={Stores} />
    <Stack.Screen name="Users" component={Users} />
    <Stack.Screen name="ManageInventory" component={ManageInventory} />
    <Stack.Screen
      name="StoreContainsProducts"
      component={StoreContainsProducts}
    />
    <Stack.Screen name="ProductInStores" component={ProductInStores} />
  </Stack.Navigator>
);

const AppNavigator = () => (
  <Drawer.Navigator
    drawerContent={CustomDrawer}
    screenOptions={{
      drawerPosition: 'right',
      headerShown: false,
      overlayColor: COLORS.backdrop,
      drawerStyle: {
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        width: '78%',
      },
    }}>
    <Drawer.Screen name="Stack" component={StackNavigator} />
    <Drawer.Screen name="Account" component={Account} />
  </Drawer.Navigator>
);

export default AppNavigator;
