import { ErrorState } from '../components/PageState';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductGallery } from '../components/ProductGallery';
import { ProductInfo } from '../components/ProductInfo';
import { useProduct } from '../hooks/useProduct';
import { Skeleton } from '../components/Skeleton';
import './ProductDetailsPage.css';

export function ProductDetailsPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const validId = /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id));
  const { data: product, error, isLoading, isFetching, refetch } = useProduct(
    validId ? Number(id) : null,
  );
  const notFound = !validId || error?.status === 404;

  const backTo = state?.fromCart ? '/cart' : { pathname: '/products', search: state?.catalogSearch };

  return (
    <section className="container product-details">
      <Link className="details-back" to={backTo}>
        <ArrowLeft size={16} aria-hidden="true" />
        {state?.fromCart ? 'Back to cart' : 'Back to products'}
      </Link>

      {notFound ? (
        <ErrorState
          heading="h1"
          title="Product not found"
          message="Check the link or return to the catalog to find another product."
        />
      ) : isLoading ? (
        <div className="details-panel" role="status">
          <span className="sr-only">Loading product details</span>
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-5">
            <Skeleton className="h-10 w-3/4 rounded" />
            <Skeleton className="h-6 w-1/3 rounded" />
            <Skeleton className="h-32 rounded" />
          </div>
        </div>
      ) : error ? (
        <ErrorState
          heading="h1"
          title="Unable to load product details"
          message="Please try loading this product again."
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      ) : product && (
        <article className="details-panel">
          <ProductGallery key={product.id} product={product} />
          <ProductInfo product={product} />
        </article>
      )}
    </section>
  );
}
