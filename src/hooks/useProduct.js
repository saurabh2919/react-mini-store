import { useQuery } from '@tanstack/react-query';
import { getProductById } from '../services/api/productService';

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: ({ signal }) => getProductById(id, { signal }),
    enabled: id !== null,
  });
}
