import { keepPreviousData, useQuery } from '@tanstack/react-query';
import {
  getProducts,
  getProductsByCategory,
  searchProducts,
} from '../services/api/productService';

/**
 * Fetch products, category-filtered products, or search results from DummyJSON
 * using TanStack Query.
 * Retains previous data while fetching the next page, category, or search query
 * to prevent UI flicker.
 * @param {object} [params] - Optional query params (`limit`, `skip`, `search`, `category`, `select`, `sortBy`, `order`).
 */
export function useProducts({ search = '', category = '', ...params } = {}) {
  const trimmedSearch = typeof search === 'string' ? search.trim() : '';
  const trimmedCategory = typeof category === 'string' ? category.trim() : '';
  const isSearching = trimmedSearch.length > 0;
  const isFilteringCategory = !isSearching && trimmedCategory.length > 0;

  let queryKey = ['products', params];
  if (isSearching) {
    queryKey = ['products', 'search', { q: trimmedSearch, ...params }];
  } else if (isFilteringCategory) {
    queryKey = [
      'products',
      'category',
      { category: trimmedCategory, ...params },
    ];
  }

  return useQuery({
    queryKey,
    queryFn: ({ signal }) => {
      if (isSearching) {
        return searchProducts(trimmedSearch, { ...params, signal });
      }
      if (isFilteringCategory) {
        return getProductsByCategory(trimmedCategory, { ...params, signal });
      }
      return getProducts({ ...params, signal });
    },
    placeholderData: keepPreviousData,
  });
}
