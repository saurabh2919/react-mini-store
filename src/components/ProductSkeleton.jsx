import './ProductSkeleton.css';

export function ProductSkeleton() {
  return (
    <div className="product-skeleton" aria-hidden="true">
      <div className="product-skeleton-media skeleton-shimmer" />
      <div className="product-skeleton-body">
        <div className="product-skeleton-lines">
          <div className="product-skeleton-line product-skeleton-line--title skeleton-shimmer" />
          <div className="product-skeleton-line product-skeleton-line--subtitle skeleton-shimmer" />
        </div>
        <div className="product-skeleton-meta">
          <div className="product-skeleton-line product-skeleton-line--price skeleton-shimmer" />
          <div className="product-skeleton-line product-skeleton-line--rating skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
