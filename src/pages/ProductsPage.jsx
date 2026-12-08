import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertCircle, PackageOpen, RefreshCw, SearchX } from "lucide-react";
import { CategoryFilter } from "../components/CategoryFilter";
import { Pagination } from "../components/Pagination";
import { ProductGrid } from "../components/ProductGrid";
import { ProductSort } from "../components/ProductSort";
import { PRODUCTS_PAGE_SIZE } from "../constants/pagination";
import { SORT_OPTIONS } from "../constants/sorting";
import { useSearch } from "../context/SearchContext";
import { useCategories } from "../hooks/useCategories";
import { useDebounce } from "../hooks/useDebounce";
import { useProducts } from "../hooks/useProducts";
import "./ProductsPage.css";

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery, setSearchQuery, clearSearch } = useSearch();
  const debouncedSearch = useDebounce(searchQuery, 350);

  const urlQuery = searchParams.get("q") ?? "";
  const urlCategory = searchParams.get("category") ?? "";
  const urlSortBy = searchParams.get("sortBy") ?? "";
  const urlOrder = searchParams.get("order") ?? "";

  const trimmedUrlQuery = urlQuery.trim();
  const isSearching = trimmedUrlQuery.length > 0;

  const [currentPage, setCurrentPage] = useState(1);
  const [prevCatalogKey, setPrevCatalogKey] = useState(
    `${trimmedUrlQuery}|${urlCategory}|${urlSortBy}|${urlOrder}`,
  );
  const prevUrlQueryRef = useRef("");

  const catalogKey = `${trimmedUrlQuery}|${urlCategory}|${urlSortBy}|${urlOrder}`;
  if (catalogKey !== prevCatalogKey) {
    setPrevCatalogKey(catalogKey);
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  }

  useEffect(() => {
    if (prevUrlQueryRef.current !== urlQuery) {
      return;
    }

    const trimmedDebounced = debouncedSearch.trim();
    if (
      debouncedSearch !== searchQuery ||
      trimmedDebounced === trimmedUrlQuery
    ) {
      return;
    }

    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      if (trimmedDebounced.length > 0) {
        nextParams.set("q", trimmedDebounced);
      } else {
        nextParams.delete("q");
      }
      return nextParams;
    });
  }, [
    debouncedSearch,
    searchQuery,
    trimmedUrlQuery,
    urlQuery,
    setSearchParams,
  ]);

  useEffect(() => {
    if (prevUrlQueryRef.current !== urlQuery) {
      prevUrlQueryRef.current = urlQuery;
      setSearchQuery(urlQuery);
    }
  }, [urlQuery, setSearchQuery]);

  const {
    data: categories = [],
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    refetch: refetchCategories,
    isFetching: isCategoriesFetching,
  } = useCategories();

  const hasLoadedCategories =
    !isCategoriesLoading && !isCategoriesError && categories.length > 0;
  const isValidUrlCategory =
    !urlCategory ||
    !hasLoadedCategories ||
    categories.some((cat) => cat.slug === urlCategory);
  const activeCategory = isValidUrlCategory ? urlCategory : "";

  const selectedSort =
    SORT_OPTIONS.find(
      (option) => option.sortBy === urlSortBy && option.order === urlOrder,
    ) ?? SORT_OPTIONS[0];
  const activeSortOption = selectedSort.value;

  const effectivePage = currentPage;
  const skip = (effectivePage - 1) * PRODUCTS_PAGE_SIZE;

  const { data, isLoading, isError, refetch, isFetching, isPlaceholderData } =
    useProducts({
      limit: PRODUCTS_PAGE_SIZE,
      skip,
      search: trimmedUrlQuery,
      category: activeCategory,
      ...(selectedSort.sortBy
        ? { sortBy: selectedSort.sortBy, order: selectedSort.order }
        : {}),
    });

  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PAGE_SIZE));
  const startItem = total === 0 ? 0 : skip + 1;
  const endItem = Math.min(effectivePage * PRODUCTS_PAGE_SIZE, total);
  const selectedCategoryName =
    categories.find((cat) => cat.slug === activeCategory)?.name ??
    activeCategory;

  function handleSelectCategory(categorySlug) {
    if (categorySlug === activeCategory) {
      return;
    }

    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      if (categorySlug) {
        nextParams.set("category", categorySlug);
      } else {
        nextParams.delete("category");
      }
      return nextParams;
    });
    setCurrentPage(1);
  }

  function handleSortChange(nextSort) {
    const nextOption =
      SORT_OPTIONS.find((option) => option.value === nextSort) ??
      SORT_OPTIONS[0];

    if (nextOption.value === activeSortOption) {
      return;
    }

    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      if (nextOption.sortBy && nextOption.order) {
        nextParams.set("sortBy", nextOption.sortBy);
        nextParams.set("order", nextOption.order);
      } else {
        nextParams.delete("sortBy");
        nextParams.delete("order");
      }
      return nextParams;
    });
    setCurrentPage(1);
  }

  function handleClearSearch() {
    clearSearch();
    setSearchParams((prevParams) => {
      if (!prevParams.has("q")) {
        return prevParams;
      }
      const nextParams = new URLSearchParams(prevParams);
      nextParams.delete("q");
      return nextParams;
    });
    setCurrentPage(1);
  }

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) {
      return;
    }
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="container products-page">
      <header className="products-header">
        <h1 className="products-title">Products</h1>
        <p className="products-description">
          Explore our curated collection of everyday essentials, tech, and home
          goods.
        </p>
      </header>

      <CategoryFilter
        categories={categories}
        selectedCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        isLoading={isCategoriesLoading}
        isError={isCategoriesError}
        onRetry={() => refetchCategories()}
        isRetrying={isCategoriesFetching}
      />

      {isLoading && (
        <ProductGrid isLoading skeletonCount={PRODUCTS_PAGE_SIZE} />
      )}

      {!isLoading && isError && (
        <div className="products-state-card" role="alert">
          <div className="products-state-icon products-state-icon--error">
            <AlertCircle size={28} strokeWidth={1.75} />
          </div>
          <h2 className="products-state-title">Unable to load products</h2>
          <p className="products-state-text">
            Something went wrong while loading the catalog. Please try again.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw size={16} aria-hidden="true" />
            {isFetching ? "Retrying..." : "Retry"}
          </button>
        </div>
      )}

      {!isLoading && !isError && products.length === 0 && (
        <div className="products-state-card">
          <div className="products-state-icon">
            {isSearching ? (
              <SearchX size={28} strokeWidth={1.75} />
            ) : (
              <PackageOpen size={28} strokeWidth={1.75} />
            )}
          </div>
          <h2 className="products-state-title">
            {isSearching
              ? "No matching products found"
              : activeCategory
                ? "No products in this category"
                : "No products available"}
          </h2>
          <p className="products-state-text">
            {isSearching
              ? `No products matched "${trimmedUrlQuery}". Try a different keyword or clear your search.`
              : activeCategory
                ? `No products were found in ${selectedCategoryName}. Try another category or view all products.`
                : "There are currently no products to display. Please check back soon."}
          </p>
          {isSearching && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleClearSearch}
            >
              Clear search
            </button>
          )}
          {!isSearching && activeCategory && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleSelectCategory("")}
            >
              View all products
            </button>
          )}
        </div>
      )}

      {!isLoading && !isError && products.length > 0 && (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3 text-sm text-[var(--color-text-muted)]">
            <p>
              Showing{" "}
              <span className="font-semibold text-[var(--color-text-heading)]">
                {startItem}–{endItem}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[var(--color-text-heading)]">
                {total}
              </span>{" "}
              {total === 1 ? "product" : "products"}
              {isSearching && (
                <>
                  {" "}
                  for{" "}
                  <span className="font-semibold text-[var(--color-text-heading)]">
                    &ldquo;{trimmedUrlQuery}&rdquo;
                  </span>
                </>
              )}
              {!isSearching && activeCategory && (
                <>
                  {" "}
                  in{" "}
                  <span className="font-semibold text-[var(--color-text-heading)]">
                    {selectedCategoryName}
                  </span>
                </>
              )}
            </p>
            <div className="flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto">
              {isFetching && isPlaceholderData && (
                <span className="text-xs font-medium text-[var(--color-secondary)]">
                  {isSearching
                    ? "Searching..."
                    : activeCategory
                      ? "Filtering..."
                      : selectedSort.sortBy
                        ? "Sorting..."
                        : `Loading page ${effectivePage}...`}
                </span>
              )}
              <ProductSort
                value={activeSortOption}
                onChange={handleSortChange}
              />
            </div>
          </div>

          <div
            className={
              isPlaceholderData
                ? "opacity-70 transition-opacity duration-200"
                : "transition-opacity duration-200"
            }
          >
            <ProductGrid products={products} />
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}
