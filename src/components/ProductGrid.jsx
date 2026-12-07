import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';
import './ProductGrid.css';

export function ProductGrid({ products = [], isLoading = false, skeletonCount = 8 }) {
  return (
    <div className="product-grid" aria-busy={isLoading}>
      {isLoading
        ? Array.from({ length: skeletonCount }, (_, index) => (
            <ProductSkeleton key={index} />
          ))
        : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
    </div>
  );
}
