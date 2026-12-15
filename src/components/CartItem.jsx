import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartItem.css';

export function CartItem({ item }) {
  const { dispatch } = useCart();
  const { id, title, thumbnail, price, quantity, stock } = item;
  const atStockLimit = quantity >= stock;

  return (
    <li className="cart-item">
      <Link className="cart-item-link" to={`/products/${id}`}>
        <img src={thumbnail} alt="" loading="lazy" />
        <h2>{title}</h2>
      </Link>
      <p className="cart-item-price">${price.toFixed(2)} each</p>
      <div className="cart-item-actions">
        <div>
          <div className="cart-quantity">
            <button
              type="button"
              aria-label={`Decrease quantity of ${title}`}
              disabled={quantity <= 1}
              onClick={() => dispatch({ type: 'DECREASE_QUANTITY', id })}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <output aria-label={`Quantity of ${title}`}>{quantity}</output>
            <button
              type="button"
              aria-label={`Increase quantity of ${title}`}
              disabled={atStockLimit}
              onClick={() => dispatch({ type: 'INCREASE_QUANTITY', id })}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
          {atStockLimit && <p className="mt-1 text-xs">Stock limit reached</p>}
        </div>
        <button
          type="button"
          className="cart-remove"
          aria-label={`Remove ${title} from cart`}
          onClick={() => dispatch({ type: 'REMOVE_ITEM', id })}
        >
          <Trash2 size={16} aria-hidden="true" /> Remove
        </button>
      </div>
    </li>
  );
}
