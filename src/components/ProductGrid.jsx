import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';
import { QuickView } from './QuickView';
import './ProductGrid.css';

export function ProductGrid({ products = [], isLoading = false, skeletonCount = 8 }) {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProduct = products.find((product) => product.id === selectedId);

  return (
    <>
      <div className="product-grid" aria-busy={isLoading}>
        {isLoading && <span className="sr-only" role="status">Loading products</span>}
        {isLoading
          ? Array.from({ length: skeletonCount }, (_, index) => (
              <ProductSkeleton key={index} />
            ))
          : products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedId}
              />
            ))}
      </div>
      <QuickView product={selectedProduct} onClose={() => setSelectedId(null)} />
    </>
  );
}
