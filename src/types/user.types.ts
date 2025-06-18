export type TAccountUser = {
  name: string;
  phone: string;
  email: string;
  password: string;
  role: string;
  access: string[];
  createdAt: Date;
  updatedAt: Date;
  _id: string;
};

export type TUserPagination = {
  currentPage: number;
  totalPages: number;
  totalUsers: number;
  pageLimit: number;
};

export type TGetUsersResponse = {
  message: string;
  users: TAccountUser[];
  pagination: TUserPagination;
};

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}
