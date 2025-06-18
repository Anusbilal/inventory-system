import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '~/services/user.service';
import useLoading from '../useLoading';

const useMe = () => {
  const { startPageLoading, stopPageLoading } = useLoading();

  const { data: userData, isLoading } = useQuery({
    queryKey: ['me'],
    queryFn: () => getCurrentUser(),
  });

  if (isLoading) {
    startPageLoading();
  } else {
    stopPageLoading();
  }

  return { userData };
};
export default useMe;
