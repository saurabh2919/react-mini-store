import { memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye, Star } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import './ProductCard.css';

export const ProductCard = memo(function ProductCard({ product, onQuickView }) {
  const { search } = useLocation();
  const { id, title, price, rating, stock, thumbnail } = product;
  const isInStock = stock > 0;
  const formattedRating = typeof rating === 'number' ? rating.toFixed(1) : '0.0';

  return (
    <article className="product-card">
      <Link
        className="product-card-link"
        to={`/products/${id}`}
        state={{ catalogSearch: search }}
      >
        <div className="product-card-media">
          <img
            src={thumbnail}
            alt=""
            className="product-card-image"
            loading="lazy"
          />
          <span
            className={`product-card-stock ${
              isInStock ? 'product-card-stock--in' : 'product-card-stock--out'
            }`}
          >
            {isInStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <div className="product-card-body">
          <h2 className="product-card-title" title={title}>
            {title}
          </h2>

          <div className="product-card-meta">
            <span className="product-card-price">{formatPrice(price)}</span>
            <span className="product-card-rating">
              <Star size={14} className="product-card-star" aria-hidden="true" />
              <span>
                <span className="sr-only">Rated </span>
                {formattedRating}
                <span className="sr-only"> out of 5</span>
              </span>
            </span>
          </div>
        </div>
      </Link>
      <button
        type="button"
        className="product-quick-view"
        aria-haspopup="dialog"
        aria-label={`Quick view of ${title}`}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          onQuickView(id);
        }}
      >
        <Eye size={16} aria-hidden="true" /> Quick view
      </button>
    </article>
  );
});
