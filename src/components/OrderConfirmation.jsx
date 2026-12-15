import { useEffect, useRef } from 'react';
import { CircleCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DeliveryAddress } from './DeliveryAddress';
import { OrderSummary } from './OrderSummary';

export function OrderConfirmation({ order }) {
  const heading = useRef(null);
  const { delivery, items, placedAt } = order;

  useEffect(() => {
    heading.current.focus();
  }, []);

  return (
    <section className="mx-auto grid max-w-lg gap-6 px-4 py-12">
      <header className="text-center">
        <CircleCheck className="mx-auto mb-4" size={48} color="var(--color-secondary)" aria-hidden="true" />
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-bold">Demo order placed</h1>
        <p className="mt-2">No payment was taken. No items will be shipped.</p>
      </header>
      <div className="checkout-panel">
        <h2>Delivery details</h2>
        <DeliveryAddress delivery={delivery} />
        <p className="checkout-note mt-3">
          Placed on <time dateTime={placedAt}>{new Date(placedAt).toLocaleString()}</time>
        </p>
      </div>
      <OrderSummary items={items} />
      <Link className="btn btn-primary" to="/products">Continue shopping</Link>
    </section>
  );
}
