import { createContext, useEffect, useContext, useState } from 'react';
import { useMatch } from 'react-router-dom';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { useDebounce } from '../hooks/useDebounce';

const SearchContext = createContext(null);

/**
 * Provides shared product search query state across the layout and catalog pages.
 */
export function SearchProvider({ children }) {
  const isCatalog = Boolean(useMatch('/products'));
  const { search: urlSearch, updateCatalog } = useCatalogParams();
  const search = isCatalog ? urlSearch : '';
  const [draft, setDraft] = useState(null);
  const debouncedDraft = useDebounce(draft, 350);
  const searchQuery = draft?.value ?? search;

  function setSearchQuery(value) {
    setDraft({ value, originalSearch: search });
  }

  useEffect(() => {
    if (!isCatalog) setDraft(null);
  }, [isCatalog]);

  useEffect(() => {
    if (!isCatalog || !draft) return;
    // A navigation or a committed search makes the previous draft obsolete.
    if (draft.originalSearch !== search) {
      setDraft(null);
      return;
    }
    if (draft === debouncedDraft && draft.value.trim() !== search) {
      updateCatalog({ q: draft.value.trim() });
    }
  }, [isCatalog, draft, debouncedDraft, search, updateCatalog]);

  function clearSearch() {
    setDraft(null);
    if (isCatalog && search) updateCatalog({ q: '' });
  }

  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery, clearSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

/**
 * Access the shared product search state and helpers.
 */
export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
