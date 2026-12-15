import { useSearchParams } from 'react-router-dom';
import { PRODUCTS_PAGE_SIZE } from '../constants/pagination';
import { SORT_OPTIONS } from '../constants/sorting';

export function useCatalogParams() {
  const [params, setParams] = useSearchParams();
  const search = (params.get('q') ?? '').trim();
  const category = params.get('category') ?? '';
  const sort = SORT_OPTIONS.find(
    (option) => option.sortBy === params.get('sortBy') && option.order === params.get('order'),
  ) ?? SORT_OPTIONS[0];

  const page = Number(params.get('page'));
  const validPage = Number.isInteger(page) && page > 0 && Number.isSafeInteger(page * PRODUCTS_PAGE_SIZE);
  const currentPage = validPage ? page : 1;

  // Changing a filter starts a new result set on page one.
  function updateCatalog(changes, options) {
    const next = new URLSearchParams(params);
    next.delete('page');
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (next.toString() !== params.toString()) {
      setParams(next, options);
    }
  }

  return { search, category, sort, currentPage, updateCatalog };
}
