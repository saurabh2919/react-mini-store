import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { ProductGallery } from '../components/ProductGallery';
import { useCart } from '../context/CartContext';
import { useProduct } from '../hooks/useProduct';
import '../components/ProductSkeleton.css';
import './ProductDetailsPage.css';

export function ProductDetailsPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const validId = /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id));
  const { data: product, error, isLoading, isFetching, refetch } = useProduct(
    validId ? Number(id) : null,
  );
  const notFound = !validId || error?.status === 404;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <section className="container product-details">
      <Link className="details-back" to={{ pathname: '/products', search: state?.catalogSearch }}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to products
      </Link>

      {notFound ? (
        <div className="details-message" role="alert">
          <h1>Product not found</h1>
          <p>Check the link or return to the catalog to find another product.</p>
        </div>
      ) : isLoading ? (
        <div className="details-panel" role="status">
          <span className="sr-only">Loading product details</span>
          <div className="skeleton-shimmer aspect-square rounded-xl" />
          <div className="space-y-5">
            <div className="skeleton-shimmer h-10 w-3/4 rounded" />
            <div className="skeleton-shimmer h-6 w-1/3 rounded" />
            <div className="skeleton-shimmer h-32 rounded" />
          </div>
        </div>
      ) : error ? (
        <div className="details-message" role="alert">
          <h1>Unable to load product details</h1>
          <button className="btn btn-primary" disabled={isFetching} onClick={() => refetch()}>
            {isFetching ? 'Retrying…' : 'Retry'}
          </button>
        </div>
      ) : product && (
        <article className="details-panel">
          <ProductGallery key={product.id} product={product} />
          <ProductInfo product={product} />
        </article>
      )}
    </section>
  );
}

function ProductInfo({ product }) {
  const { title, category, rating, price, discountPercentage, stock, description } = product;
  const { items, dispatch } = useCart();
  const quantity = items.find((item) => item.id === product.id)?.quantity ?? 0;
  const atStockLimit = quantity >= stock;

  const specifications = [
    ['Brand', product.brand],
    ['SKU', product.sku],
    ['Warranty', product.warrantyInformation],
    ['Shipping', product.shippingInformation],
    ['Returns', product.returnPolicy],
  ];

  return (
    <div className="details-info">
      <header>
        <p className="details-category">{category?.replaceAll('-', ' ')}</p>
        <h1>{title}</h1>
      </header>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-1">
          <Star size={16} fill="currentColor" color="var(--color-accent)" aria-hidden="true" />
          {rating.toFixed(1)} / 5
        </span>
        <span>{stock > 0 ? `${stock} in stock` : 'Out of stock'}</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <strong className="details-price">${price.toFixed(2)}</strong>
        {discountPercentage > 0 && (
          <span className="details-discount">{discountPercentage}% discount</span>
        )}
      </div>
      <p>{description}</p>
      <div>
        <button
          type="button"
          className="btn btn-primary w-full"
          disabled={atStockLimit}
          onClick={() => dispatch({ type: 'ADD_ITEM', product })}
        >
          <ShoppingCart size={18} aria-hidden="true" /> Add to Cart
        </button>
        <p className="details-note" role="status">
          {quantity > 0 && `${quantity} in your cart`}
          {quantity > 0 && atStockLimit && ' · Stock limit reached'}
        </p>
      </div>
      <section>
        <h2 className="mb-2 text-lg font-semibold">Specifications</h2>
        <dl>
          {specifications.map(([label, value]) => value && (
            <div className="details-spec" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
