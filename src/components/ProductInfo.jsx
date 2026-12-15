import { useToast } from '../context/ToastContext';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';
import './ProductInfo.css';

export function ProductInfo({ product, preview = false }) {
  const notify = useToast();
  const Heading = preview ? 'h2' : 'h1';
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
        <Heading className="details-title">{title}</Heading>
      </header>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-1">
          <Star size={16} fill="currentColor" color="var(--color-accent)" aria-hidden="true" />
          {rating.toFixed(1)} / 5
        </span>
        <span>{stock > 0 ? `${stock} in stock` : 'Out of stock'}</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <strong className="details-price">{formatPrice(price)}</strong>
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
          onClick={() => {
            dispatch({ type: 'ADD_ITEM', product });
            notify(`${title} added to your cart.`);
          }}
        >
          <ShoppingCart size={18} aria-hidden="true" /> Add to Cart
        </button>
        <p className="details-note" role="status">
          {quantity > 0 && `${quantity} in your cart`}
          {quantity > 0 && atStockLimit && ' · Stock limit reached'}
        </p>
      </div>
      {!preview && (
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
      )}
    </div>
  );
}
