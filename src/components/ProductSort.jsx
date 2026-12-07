import { ArrowUpDown, ChevronDown } from 'lucide-react';
import { SORT_OPTIONS } from '../constants/sorting';
import './ProductSort.css';

export function ProductSort({ value, onChange, disabled = false }) {
  const isActive = Boolean(value);

  return (
    <div className="product-sort">
      <label htmlFor="product-sort-select" className="sr-only">
        Sort products
      </label>
      <div
        className={`product-sort-control ${isActive ? 'product-sort-control--active' : ''}`}
      >
        <ArrowUpDown
          size={15}
          className="product-sort-icon"
          aria-hidden="true"
        />
        <select
          id="product-sort-select"
          className="product-sort-select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value || 'default'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="product-sort-chevron"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
