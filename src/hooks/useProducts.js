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
export function useProducts({ search = '', category = '', enabled = true, ...params } = {}) {
  const trimmedSearch = typeof search === 'string' ? search.trim() : '';
  const trimmedCategory = typeof category === 'string' ? category.trim() : '';
  const isSearching = trimmedSearch.length > 0;
  const isFilteringCategory = trimmedCategory.length > 0;
  const combined = isSearching && isFilteringCategory;
  // Cache the full search once so changing category or page can reuse it.
  const searchParams = combined ? { ...params, limit: 0, skip: 0 } : params;

  let queryKey = ['products', params];
  if (isSearching) {
    queryKey = ['products', 'search', { q: trimmedSearch, ...searchParams }];
  } else if (isFilteringCategory) {
    queryKey = [
      'products',
      'category',
      { category: trimmedCategory, ...params },
    ];
  }

  return useQuery({
    queryKey,
    enabled,
    queryFn: ({ signal }) => {
      if (isSearching) {
        return searchProducts(trimmedSearch, { ...searchParams, signal });
      }
      if (isFilteringCategory) {
        return getProductsByCategory(trimmedCategory, { ...params, signal });
      }
      return getProducts({ ...params, signal });
    },
    select(data) {
      if (!combined) return data;
      const matches = data.products.filter((product) => product.category === trimmedCategory);
      const { skip = 0, limit = 0 } = params;
      return {
        products: matches.slice(skip, limit ? skip + limit : undefined),
        total: matches.length,
        skip,
        limit,
      };
    },
    placeholderData: combined ? undefined : keepPreviousData,
  });
}
