import { PackageOpen } from 'lucide-react';
import { formatCents } from '../utils/currency';
import { OrderLoadError } from '../components/OrderLoadError';
import { OrderMetadata } from '../components/OrderMetadata';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../hooks/useOrders';
import './OrderHistoryPage.css';

export function OrderHistoryPage() {
  const { user } = useAuth();
  const { data: orders, isPending, isError, refetch } = useOrders();

  return (
    <section className="container order-history">
      <h1>Order history</h1>
      <p className="order-history-note">Orders saved for {user.username} in this browser.</p>

      {isPending ? (
        <p role="status">Loading orders…</p>
      ) : isError ? (
        <OrderLoadError onRetry={() => refetch()} />
      ) : orders.length === 0 ? (
        <div className="order-history-card py-10 text-center">
          <PackageOpen size={40} className="mx-auto mb-3" color="var(--color-secondary)" aria-hidden="true" />
          <h2 className="text-xl font-semibold">No orders yet</h2>
          <p className="mt-2">Your first demo order will appear here after checkout.</p>
          <Link className="btn btn-primary mt-4" to="/products">Browse products</Link>
        </div>
      ) : (
        <ul className="grid gap-5">
          {orders.map((order) => (
            <li key={order.id} className="order-history-card">
              <OrderMetadata order={order} />
              <ul className="my-4 grid gap-3">
                {order.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3">
                    <img src={item.thumbnail} alt="" width="48" height="48" loading="lazy" />
                    <span>{item.title} × {item.quantity}</span>
                  </li>
                ))}
              </ul>
              <p className="order-history-total">
                <span>Total</span>
                <span>{formatCents(order.totals.total)}</span>
              </p>
              <Link
                className="btn btn-outline mt-4"
                to={`/orders/${order.id}`}
                aria-label={`View details for order ${order.id}`}
              >
                View details
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
