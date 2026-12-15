import { Skeleton } from './Skeleton';
import './ProductSkeleton.css';

export function ProductSkeleton() {
  return (
    <div className="product-skeleton" aria-hidden="true">
      <Skeleton className="product-skeleton-media" />
      <div className="product-skeleton-body">
        <div className="product-skeleton-lines">
          <Skeleton className="product-skeleton-line product-skeleton-line--title" />
          <Skeleton className="product-skeleton-line product-skeleton-line--subtitle" />
        </div>
        <div className="product-skeleton-meta">
          <Skeleton className="product-skeleton-line product-skeleton-line--price" />
          <Skeleton className="product-skeleton-line product-skeleton-line--rating" />
        </div>
      </div>
    </div>
  );
}
