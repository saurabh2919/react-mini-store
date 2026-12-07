import { Star } from 'lucide-react';
import './ProductCard.css';

export function ProductCard({ product }) {
  const { title, price, rating, stock, thumbnail } = product;
  const isInStock = stock > 0;
  const formattedPrice = Number(price).toFixed(2);
  const formattedRating = typeof rating === 'number' ? rating.toFixed(1) : '0.0';

  return (
    <article className="product-card">
      <div className="product-card-media">
        <img
          src={thumbnail}
          alt={title}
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
          <span className="product-card-price">${formattedPrice}</span>
          <span
            className="product-card-rating"
            aria-label={`Rated ${formattedRating} out of 5`}
          >
            <Star size={14} className="product-card-star" aria-hidden="true" />
            <span>{formattedRating}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
