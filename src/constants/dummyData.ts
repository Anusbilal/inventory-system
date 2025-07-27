import { TAnalytics } from '~/types/analytics.types';

export const HOME_DATA = [
  {
    title: 'Products',
    navigateTo: 'Products',
  },
  {
    title: 'Stores',
    navigateTo: 'Stores',
  },
  {
    title: 'Items',
    navigateTo: 'Home',
  },
  {
    title: 'Cost',
    navigateTo: 'Home',
  },
  {
    title: 'Activities',
    navigateTo: 'Activities',
  },
  {
    title: 'Users',
    navigateTo: 'Users',
  },
];

export const titleToKeyMap: Record<string, keyof TAnalytics> = {
  Products: 'products',
  Stores: 'stores',
  Items: 'items',
  Activities: 'activities',
  Users: 'users',
  Cost: 'total_cost',
};
