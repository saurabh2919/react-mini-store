import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pagination.css';

/**
 * Reusable pagination controls for navigating page-by-page.
 * @param {object} props
 * @param {number} props.currentPage - Active 1-based page number.
 * @param {number} props.totalPages - Total number of available pages.
 * @param {(page: number) => void} props.onPageChange - Callback invoked with target page number.
 * @param {boolean} [props.isDisabled] - Optionally disable navigation while a transition is in progress.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isDisabled = false,
}) {
  if (totalPages <= 1) {
    return null;
  }

  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <nav className="pagination" aria-label="Product pagination">
      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={isFirstPage || isDisabled}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} aria-hidden="true" />
        <span>Previous</span>
      </button>

      <p className="pagination-status" aria-live="polite">
        Page <span className="pagination-page-num">{currentPage}</span> of{' '}
        <span className="pagination-page-num">{totalPages}</span>
      </p>

      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLastPage || isDisabled}
        aria-label="Next page"
      >
        <span>Next</span>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </nav>
  );
}
