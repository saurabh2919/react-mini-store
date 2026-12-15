import { memo } from 'react';
import { motion } from 'motion/react';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import './CartItem.css';

export const CartItem = memo(function CartItem({ item, dispatch, cartHeading }) {
  const notify = useToast();
  const { id, title, thumbnail, price, quantity, stock } = item;
  const atStockLimit = quantity >= stock;

  return (
    <motion.li layout="position" transition={{ duration: 0.2 }} className="cart-item">
      <Link className="cart-item-link" to={`/products/${id}`} state={{ fromCart: true }}>
        <img src={thumbnail} alt="" loading="lazy" />
        <h2>{title}</h2>
      </Link>
      <p className="cart-item-price">{formatPrice(price)} each</p>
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
          onClick={(event) => {
            const row = event.currentTarget.closest('li');
            const neighbor = row.nextElementSibling ?? row.previousElementSibling;
            const target = neighbor?.querySelector('a') ?? cartHeading.current;
            target.focus();
            dispatch({ type: 'REMOVE_ITEM', id });
            notify(`${title} removed from your cart.`);
          }}
        >
          <Trash2 size={16} aria-hidden="true" /> Remove
        </button>
      </div>
    </motion.li>
  );
});
