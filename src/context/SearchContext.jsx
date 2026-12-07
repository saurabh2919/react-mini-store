import { createContext, useCallback, useContext, useState } from 'react';

const SearchContext = createContext(null);

/**
 * Provides shared product search query state across the layout and catalog pages.
 */
export function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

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
