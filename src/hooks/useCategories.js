import { useQuery } from '@tanstack/react-query';
import { getProductCategories } from '../services/api/productService';

/**
 * Fetch all product categories from DummyJSON using TanStack Query.
 */
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: ({ signal }) => getProductCategories({ signal }),
    staleTime: 1000 * 60 * 10,
  });
}
