export type TSignIn = {
  email: string;
  password: string;
};

export type TToken = {
  token: string;
};

export type TUser = {
  _id: string;
  name: string;
  email: string;
};

export type TLoginResponse = {
  message: string;
  user: TUser;
  token: string;
};

export type TTokendData = {
  user: TUser;
};
