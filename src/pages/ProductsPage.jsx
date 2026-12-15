import { useEffect } from "react";
import { useCatalogParams } from "../hooks/useCatalogParams";
import { AlertCircle, PackageOpen, RefreshCw, SearchX } from "lucide-react";
import { CategoryFilter } from "../components/CategoryFilter";
import { Pagination } from "../components/Pagination";
import { ProductGrid } from "../components/ProductGrid";
import { ProductSort } from "../components/ProductSort";
import { PRODUCTS_PAGE_SIZE } from "../constants/pagination";
import { SORT_OPTIONS } from "../constants/sorting";
import { useSearch } from "../context/SearchContext";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";
import "./ProductsPage.css";

export function ProductsPage() {
  const { search, category, sort, currentPage, updateCatalog } = useCatalogParams();
  const { clearSearch } = useSearch();
  const isSearching = Boolean(search);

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
    !category ||
    !hasLoadedCategories ||
    categories.some((cat) => cat.slug === category);
  const activeCategory = isValidUrlCategory ? category : "";

  const skip = (currentPage - 1) * PRODUCTS_PAGE_SIZE;

  const { data, isLoading, isError, refetch, isFetching, isPlaceholderData } =
    useProducts({
      limit: PRODUCTS_PAGE_SIZE,
      skip,
      search,
      category: activeCategory,
      ...(sort.sortBy
        ? { sortBy: sort.sortBy, order: sort.order }
        : {}),
    });

  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PAGE_SIZE));
  const startItem = (data?.skip ?? 0) + 1;
  const endItem = startItem + products.length - 1;
  const pageOutOfRange = Boolean(data) && !isPlaceholderData && currentPage > totalPages;
  const selectedCategoryName =
    categories.find((cat) => cat.slug === activeCategory)?.name ??
    activeCategory;

  // A bookmarked page may no longer exist if the catalog shrinks.
  useEffect(() => {
    if (pageOutOfRange) {
      updateCatalog({ page: totalPages }, { replace: true });
    }
  }, [pageOutOfRange, totalPages, updateCatalog]);

  function handleSelectCategory(slug) {
    if (slug !== activeCategory) updateCatalog({ category: slug });
  }

  function handleSortChange(value) {
    const option = SORT_OPTIONS.find((item) => item.value === value);
    if (option) updateCatalog({ sortBy: option.sortBy, order: option.order });
  }

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) return;
    updateCatalog({ page: nextPage });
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

      {(isLoading || pageOutOfRange) && (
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

      {!isLoading && !pageOutOfRange && !isError && products.length === 0 && (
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
              ? `No products matched "${search}"${activeCategory ? ` in ${selectedCategoryName}` : ""}. Try a different keyword or clear your search.`
              : activeCategory
                ? `No products were found in ${selectedCategoryName}. Try another category or view all products.`
                : "There are currently no products to display. Please check back soon."}
          </p>
          {isSearching && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={clearSearch}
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
                    &ldquo;{search}&rdquo;
                  </span>
                </>
              )}
              {activeCategory && (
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
                      : sort.sortBy
                        ? "Sorting..."
                        : `Loading page ${currentPage}...`}
                </span>
              )}
              <ProductSort
                value={sort.value}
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
            isDisabled={isPlaceholderData}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}
