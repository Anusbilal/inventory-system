export const PERMISSION_DATA = [
  {
    title: 'Products',
    key: 'products',
    children: [
      { title: 'View Products', key: 'view_products' },
      { title: 'Create Product', key: 'create_product' },
      { title: 'Update Product', key: 'update_product' },
    ],
  },
  {
    title: 'Stores',
    key: 'stores',
    children: [
      { title: 'View Stores', key: 'view_stores' },
      { title: 'Create Store', key: 'create_store' },
      { title: 'Update Store', key: 'update_store' },
    ],
  },
  {
    title: 'Inventory',
    key: 'inventory',
    children: [{ title: 'Create Inventory', key: 'create_inventory' }],
  },
  {
    title: 'Analytic',
    key: 'analytic',
    children: [{ title: 'View Analytics', key: 'view_analytics' }],
  },
  {
    title: 'Activities',
    key: 'activities',
    children: [{ title: 'View Activities', key: 'view_activities' }],
  },
  {
    title: 'Users',
    key: 'users',
    children: [
      { title: 'View Users', key: 'view_users' },
      { title: 'Create User', key: 'create_user' },
      { title: 'Update User', key: 'update_user' },
      { title: 'Delete User', key: 'delete_user' },
    ],
  },
];

export const ACCESS = {
  VIEW_PRODUCTS: 'view_products',
  CREATE_PRODUCT: 'create_product',
  UPDATE_PRODUCT: 'update_product',
  VIEW_STORES: 'view_stores',
  CREATE_STORE: 'create_store',
  UPDATE_STORE: 'update_store',
  CREATE_INVENTORY: 'create_inventory',
  VIEW_ANALYTICS: 'view_analytics',
  VIEW_ACTIVITIES: 'view_activities',
  VIEW_USERS: 'view_users',
  CREATE_USER: 'create_user',
  UPDATE_USER: 'update_user',
  DELETE_USER: 'delete_user',
};
