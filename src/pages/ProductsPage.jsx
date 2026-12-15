import { useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { useCatalogParams } from "../hooks/useCatalogParams";
import { EmptyState, ErrorState } from "../components/PageState";
import { SearchX } from "lucide-react";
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
  const reduceMotion = useReducedMotion();
  const { search, category, sort, currentPage, updateCatalog } = useCatalogParams();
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

  // A direct category link needs validation before we request its products.
  const checkingCategory = Boolean(category) && isCategoriesLoading;
  const skip = (currentPage - 1) * PRODUCTS_PAGE_SIZE;

  const { data, isLoading, isError, refetch, isFetching, isPlaceholderData } =
    useProducts({
      enabled: !checkingCategory,
      limit: PRODUCTS_PAGE_SIZE,
      skip,
      search,
      category: activeCategory,
      ...(sort.sortBy
        ? { sortBy: sort.sortBy, order: sort.order }
        : {}),
    });

  const loading = checkingCategory || isLoading;
  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PAGE_SIZE));
  const startItem = (data?.skip ?? 0) + 1;
  const endItem = startItem + products.length - 1;
  const pageOutOfRange = !checkingCategory && Boolean(data) && !isPlaceholderData && currentPage > totalPages;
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
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <section className="container store-page">
      <header className="products-header">
        <h1 className="page-title mb-2">Products</h1>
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

      {(loading || pageOutOfRange) && (
        <ProductGrid isLoading skeletonCount={PRODUCTS_PAGE_SIZE} />
      )}

      {!loading && isError && (
        <ErrorState
          title="Unable to load products"
          message="Something went wrong while loading the catalog. Please try again."
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      )}

      {!loading && !pageOutOfRange && !isError && products.length === 0 && (
        <EmptyState
          icon={isSearching ? SearchX : undefined}
          title={
            isSearching
              ? "No matching products found"
              : activeCategory
                ? "No products in this category"
                : "No products available"
          }
          message={
            isSearching
              ? `No products matched "${search}"${activeCategory ? ` in ${selectedCategoryName}` : ""}. Try a different keyword or clear your search.`
              : activeCategory
                ? `No products were found in ${selectedCategoryName}. Try another category or view all products.`
                : "There are currently no products to display. Please check back soon."
          }
        >
          {isSearching && <ClearSearchButton />}
          {!isSearching && activeCategory && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleSelectCategory("")}
            >
              View all products
            </button>
          )}
        </EmptyState>
      )}

      {!loading && !isError && products.length > 0 && (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3 text-sm text-[var(--color-text-muted)]">
            <p className="wrap-anywhere">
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

// Only the button needs access to the navbar's in-progress search.
function ClearSearchButton() {
  const { clearSearch } = useSearch();
  return (
    <button type="button" className="btn btn-primary" onClick={clearSearch}>
      Clear search
    </button>
  );
}
