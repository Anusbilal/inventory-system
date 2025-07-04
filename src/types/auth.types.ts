import { TAccountUser } from './user.types';

export type TSignIn = {
  email: string;
  password: string;
};

export type TToken = {
  token: string;
};

export type TLoginResponse = {
  user: TAccountUser;
  token: string;
  refreshToken: string;
};

export type TUser = {
  exp: number;
  iat: number;
  user: TAccountUser;
};
