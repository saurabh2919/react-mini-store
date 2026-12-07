import { AlertCircle, RefreshCw } from 'lucide-react';
import './CategoryFilter.css';

const SKELETON_COUNT = 8;

export function CategoryFilter({
  categories = [],
  selectedCategory = '',
  onSelectCategory,
  isLoading = false,
  isError = false,
  onRetry,
  isRetrying = false,
}) {
  if (isLoading) {
    return (
      <div
        className="category-filter"
        aria-label="Loading product categories"
        aria-busy="true"
      >
        <div className="category-filter-list">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <span
              key={index}
              className="category-chip-skeleton"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="category-filter" role="alert">
        <div className="category-filter-error">
          <span className="category-filter-error-text">
            <AlertCircle size={16} aria-hidden="true" />
            Unable to load categories.
          </span>
          {onRetry && (
            <button
              type="button"
              className="category-filter-retry"
              onClick={onRetry}
              disabled={isRetrying}
            >
              <RefreshCw size={14} aria-hidden="true" />
              {isRetrying ? 'Retrying...' : 'Retry'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <nav className="category-filter" aria-label="Product categories">
      <div className="category-filter-list">
        <button
          type="button"
          className={`category-chip ${selectedCategory === '' ? 'category-chip--active' : ''}`}
          aria-pressed={selectedCategory === ''}
          onClick={() => onSelectCategory('')}
        >
          All Categories
        </button>
        {categories.map((category) => {
          const isSelected = selectedCategory === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              className={`category-chip ${isSelected ? 'category-chip--active' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(category.slug)}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
