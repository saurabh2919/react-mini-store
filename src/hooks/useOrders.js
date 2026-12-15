import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { loadOrders } from '../utils/orderStorage';

export function useOrders() {
  const { user } = useAuth();
  const userId = user?.id;

  return useQuery({
    enabled: Boolean(userId),
    queryKey: ['orders', userId],
    queryFn: () => loadOrders(userId),
    networkMode: 'always',
    retry: false,
    // Read the latest local orders each time this page opens.
    staleTime: 0,
    gcTime: 0,
  });
}
