import { useQueryClient } from '@tanstack/react-query';

const useLogout = () => {
  const queryClient = useQueryClient();

  const logoutShow = () => {
    queryClient.setQueryData(['isLogout'], true);
  };

  const logoutHide = () => {
    queryClient.setQueryData(['isLogout'], false);
  };

  return { logoutShow, logoutHide };
};

export default useLogout;
