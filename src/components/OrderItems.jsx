import { formatPrice } from '../utils/currency';
import './OrderItems.css';

export function OrderItems({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} className="order-item">
          <img src={item.thumbnail} alt="" width="56" height="56" loading="lazy" />
          <div>
            <p className="font-semibold">{item.title}</p>
            <p>
              {item.quantity} × {formatPrice(item.price)}
              {item.discountPercentage > 0 && ` · ${item.discountPercentage}% off`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
