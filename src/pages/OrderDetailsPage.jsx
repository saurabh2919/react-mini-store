import { OrderLoadError } from '../components/OrderLoadError';
import { OrderMetadata } from '../components/OrderMetadata';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DeliveryAddress } from '../components/DeliveryAddress';
import { OrderItems } from '../components/OrderItems';
import { OrderSummary } from '../components/OrderSummary';
import { useOrders } from '../hooks/useOrders';
import './OrderHistoryPage.css';

export function OrderDetailsPage() {
  const { orderId } = useParams();
  const { data: orders, isPending, isError, refetch } = useOrders();
  const order = orders?.find((item) => item.id === orderId);

  return (
    <section className="container order-history">
      <Link className="btn btn-outline mb-4" to="/orders">
        <ArrowLeft size={16} aria-hidden="true" /> Back to orders
      </Link>
      <h1>Order details</h1>

      {isPending ? (
        <p role="status">Loading order…</p>
      ) : isError ? (
        <OrderLoadError onRetry={() => refetch()} />
      ) : !order ? (
        <div className="order-history-card mt-4" role="alert">
          <h2 className="text-lg font-semibold">Order unavailable</h2>
          <p className="mt-2">Check the link or return to your order history to see orders saved for this account in this browser.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-5">
          <section className="order-history-card">
            <OrderMetadata order={order} />
            <h2 className="mt-5 text-lg font-semibold">Purchased items</h2>
            <OrderItems items={order.items} />
          </section>
          <div className="grid items-start gap-5 sm:grid-cols-2">
            <section className="order-history-card">
              <h2 className="text-lg font-semibold">Delivery details</h2>
              <DeliveryAddress delivery={order.delivery} />
              <p className="mt-3">{order.delivery.phone}</p>
              <p>{order.delivery.email}</p>
            </section>
            <OrderSummary totals={order.totals} />
          </div>
        </div>
      )}
    </section>
  );
}
