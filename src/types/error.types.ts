export type TError = Record<string, string> & {
  response: {
    status: number;
    data: {
      error: string;
    };
  };
};

export type TFieldErrors = Record<string, string>;
