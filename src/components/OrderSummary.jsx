import { formatCents } from '../utils/currency';
import './OrderSummary.css';

export function OrderSummary({ totals }) {
  const { subtotal, discount, total } = totals;

  return (
    <section className="store-panel order-summary">
      <h2>Order summary</h2>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatCents(subtotal)}</dd>
        </div>
        <div className="order-discount">
          <dt>Discount</dt>
          <dd>{formatCents(discount ? -discount : 0)}</dd>
        </div>
        <div className="order-total">
          <dt>Total</dt>
          <dd>{formatCents(total)}</dd>
        </div>
      </dl>
    </section>
  );
}
