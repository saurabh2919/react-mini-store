import { EmptyState } from '../components/PageState';
import { formatCents } from '../utils/currency';
import { OrderLoadError } from '../components/OrderLoadError';
import { OrderMetadata } from '../components/OrderMetadata';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { OrderSkeleton } from '../components/Skeleton';
import { useOrders } from '../hooks/useOrders';
import './OrderHistoryPage.css';

export function OrderHistoryPage() {
  const { user } = useAuth();
  const { data: orders, isPending, isError, isFetching, refetch } = useOrders();

  return (
    <section className="container store-page order-history">
      <h1 className="page-title">Order history</h1>
      <p className="order-history-note">Orders saved for {user.username} in this browser.</p>

      {isPending ? (
        <OrderSkeleton label="Loading orders…" />
      ) : isError ? (
        <OrderLoadError onRetry={() => refetch()} isRetrying={isFetching} />
      ) : orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          message="Your first demo order will appear here after checkout."
        >
          <Link className="btn btn-primary" to="/products">Browse products</Link>
        </EmptyState>
      ) : (
        <ul className="grid gap-5">
          {orders.map((order) => (
            <li key={order.id} className="store-panel">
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
