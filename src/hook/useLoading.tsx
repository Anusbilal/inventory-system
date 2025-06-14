import { useQueryClient } from '@tanstack/react-query';

const useLoading = () => {
  const queryClient = useQueryClient();

  const startLoading = () => {
    queryClient.setQueryData(['loading'], true);
  };

  const stopLoading = () => {
    queryClient.setQueryData(['loading'], false);
  };

  const startPageLoading = () => {
    queryClient.setQueryData(['pageLoading'], true);
  };

  const stopPageLoading = () => {
    queryClient.setQueryData(['pageLoading'], false);
  };

  return { startLoading, stopLoading, startPageLoading, stopPageLoading };
};

export default useLoading;
