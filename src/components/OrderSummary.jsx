import { calculateCartTotals } from '../utils/cartUtils';
import './OrderSummary.css';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function OrderSummary({ items }) {
  const { subtotal, discount, total } = calculateCartTotals(items);

  return (
    <section className="order-summary">
      <h2>Order summary</h2>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>Subtotal</dt>
          <dd>{currency.format(subtotal / 100)}</dd>
        </div>
        <div className="order-discount">
          <dt>Discount</dt>
          <dd>{currency.format(discount ? -discount / 100 : 0)}</dd>
        </div>
        <div className="order-total">
          <dt>Total</dt>
          <dd>{currency.format(total / 100)}</dd>
        </div>
      </dl>
    </section>
  );
}
