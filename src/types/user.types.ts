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

export type TGetUsersResponse = {
  total_pages: number;
  total_rows: number;
  from: number;
  to: number;
  users: TAccountUser[];
  next_page: number;
};
