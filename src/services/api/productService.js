import { apiClient } from './apiClient';
import { ApiError } from './apiError';

function assertProductListResponse(data) {
  if (
    !data ||
    !Array.isArray(data.products) ||
    typeof data.total !== 'number' ||
    typeof data.skip !== 'number' ||
    typeof data.limit !== 'number'
  ) {
    throw new ApiError('Invalid product list response received from the server.', {
      code: 'INVALID_RESPONSE',
      details: data,
    });
  }
  return data;
}

function assertProductResponse(data) {
  if (
    !data ||
    typeof data.id !== 'number' ||
    typeof data.title !== 'string' ||
    !Number.isFinite(data.price) ||
    !Number.isFinite(data.rating) ||
    !Number.isFinite(data.stock)
  ) {
    throw new ApiError('Invalid product details response received from the server.', {
      code: 'INVALID_RESPONSE',
      details: data,
    });
  }
  return data;
}

function assertCategoriesResponse(data) {
  if (!Array.isArray(data)) {
    throw new ApiError('Invalid categories response received from the server.', {
      code: 'INVALID_RESPONSE',
      details: data,
    });
  }
  return data;
}

function buildRequestConfig({ signal, ...params } = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ''),
  );
  return {
    params: cleanParams,
    ...(signal ? { signal } : {}),
  };
}

/**
 * Fetch a paginated list of products from DummyJSON.
 * @param {object} [options] - Query parameters (`limit`, `skip`, `select`, `sortBy`, `order`) and optional `signal`.
 */
export async function getProducts(options = {}) {
  const { data } = await apiClient.get('/products', buildRequestConfig(options));
  return assertProductListResponse(data);
}

/**
 * Fetch a single product by its numeric ID.
 * @param {number|string} id - Product ID.
 * @param {object} [options] - Optional `signal`.
 */
export async function getProductById(id, options = {}) {
  if (id === undefined || id === null || id === '') {
    throw new ApiError('Product ID is required.', { code: 'INVALID_INPUT' });
  }
  const { data } = await apiClient.get(`/products/${id}`, buildRequestConfig(options));
  return assertProductResponse(data);
}

/**
 * Fetch all product categories from DummyJSON.
 * @param {object} [options] - Optional `signal`.
 */
export async function getProductCategories(options = {}) {
  const { data } = await apiClient.get('/products/categories', buildRequestConfig(options));
  return assertCategoriesResponse(data);
}

/**
 * Fetch products belonging to a specific category slug.
 * @param {string} category - Category slug (e.g. 'smartphones').
 * @param {object} [options] - Query parameters (`limit`, `skip`, `select`, `sortBy`, `order`) and optional `signal`.
 */
export async function getProductsByCategory(category, options = {}) {
  if (!category) {
    throw new ApiError('Category is required.', { code: 'INVALID_INPUT' });
  }
  const encodedCategory = encodeURIComponent(category);
  const { data } = await apiClient.get(
    `/products/category/${encodedCategory}`,
    buildRequestConfig(options),
  );
  return assertProductListResponse(data);
}

/**
 * Search products by query string.
 * @param {string} query - Search term.
 * @param {object} [options] - Query parameters (`limit`, `skip`, `select`, `sortBy`, `order`) and optional `signal`.
 */
export async function searchProducts(query, options = {}) {
  const trimmedQuery = typeof query === 'string' ? query.trim() : '';
  const { data } = await apiClient.get(
    '/products/search',
    buildRequestConfig({ ...options, q: trimmedQuery }),
  );
  return assertProductListResponse(data);
}
