import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

export type TRootStackParamList = {
  Home: undefined;
  Activities: undefined;
  Products: undefined;
  Stores: undefined;
  Users: undefined;
  SignIn: undefined;
  ProductInStores: {
    product_id: string;
  };
  StoreContainsProducts: {
    store_id: string;
  };
  ManageInventory: undefined;
};

export type TRootDrawerParamList = {
  Stack: undefined;
  Account: undefined;
};

// For screen components using navigation
export type NavigationProps = CompositeNavigationProp<
  DrawerNavigationProp<TRootDrawerParamList>,
  NativeStackNavigationProp<TRootStackParamList>
>;

export type TSignInProps = NativeStackScreenProps<
  TRootStackParamList,
  'SignIn'
>;

export type THomeNavigationType = {
  Home: undefined;
  Activities: undefined;
  Products: undefined;
  Stores: undefined;
  Users: undefined;
  SignIn: undefined;
};
