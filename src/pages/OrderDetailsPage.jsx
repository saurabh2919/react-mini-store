import { ErrorState } from '../components/PageState';
import { OrderLoadError } from '../components/OrderLoadError';
import { OrderMetadata } from '../components/OrderMetadata';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DeliveryAddress } from '../components/DeliveryAddress';
import { OrderItems } from '../components/OrderItems';
import { OrderSummary } from '../components/OrderSummary';
import { OrderSkeleton } from '../components/Skeleton';
import { useOrders } from '../hooks/useOrders';
import './OrderHistoryPage.css';

export function OrderDetailsPage() {
  const { orderId } = useParams();
  const { data: orders, isPending, isError, isFetching, refetch } = useOrders();
  const order = orders?.find((item) => item.id === orderId);

  return (
    <section className="container store-page order-history">
      <Link className="btn btn-outline mb-4" to="/orders">
        <ArrowLeft size={16} aria-hidden="true" /> Back to orders
      </Link>
      <h1 className="page-title">Order details</h1>

      {isPending ? (
        <OrderSkeleton label="Loading order…" />
      ) : isError ? (
        <OrderLoadError onRetry={() => refetch()} isRetrying={isFetching} />
      ) : !order ? (
        <ErrorState
          title="Order unavailable"
          message="Check the link or return to your order history to see orders saved for this account in this browser."
        />
      ) : (
        <div className="mt-4 grid gap-5">
          <section className="store-panel">
            <OrderMetadata order={order} />
            <h2 className="mt-5 text-lg font-semibold">Purchased items</h2>
            <OrderItems items={order.items} />
          </section>
          <div className="grid items-start gap-5 sm:grid-cols-2">
            <section className="store-panel">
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
