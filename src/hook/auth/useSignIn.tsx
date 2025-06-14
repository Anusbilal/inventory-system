import { useState } from 'react';
import { TLoginResponse, TSignIn } from '~/types/auth.types';
import { validateWithZod } from '~/utils/error-handling';
import { signInSchema } from '~/validations/auth.schema';
import { useMutation } from '@tanstack/react-query';
import { signIn } from '~/services/auth.service';
import { Alert } from 'react-native';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { TError } from '~/types/error.types';
import useAuth from './useAuth';
import useLoading from '../useLoading';

const useSignIn = () => {
  const { login } = useAuth();
  const { startLoading, stopLoading } = useLoading();

  const [signInDetail, setSignInDetail] = useState<TSignIn>({
    email: '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState<TSignIn | null>(null);

  const handleChange = (name: string, value: string) => {
    setSignInDetail(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignIn = async () => {
    try {
      setFieldErrors(null);

      await validateWithZod(signInSchema, signInDetail);
      signInMutation.mutate(signInDetail);
    } catch (validationErrors) {
      setFieldErrors(validationErrors as TSignIn);
    }
  };

  const signInMutation = useMutation({
    mutationFn: signIn,
    onMutate: startLoading,
    onSuccess: async (data: TLoginResponse) => {
      if (data?.user) {
        const tokenData = {
          token: data.token,
        };
        await login(tokenData);
      }
    },
    onError: (error: TError) => {
      if (error.response.data.error) {
        Alert.alert('Login Failed:', error.response.data.error);
      } else {
        Alert.alert('Operation Failed:', ERROR_MESSAGES.operationFailed);
      }
    },
    onSettled: stopLoading,
  });

  return {
    signInDetail,
    handleChange,
    handleSignIn,
    fieldErrors,
  };
};

export default useSignIn;
