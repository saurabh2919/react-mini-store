import { useToast } from '../context/ToastContext';
import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { DeliveryAddress } from '../components/DeliveryAddress';
import { DeliveryForm } from '../components/DeliveryForm';
import { OrderConfirmation } from '../components/OrderConfirmation';
import { OrderItems } from '../components/OrderItems';
import { OrderSummary } from '../components/OrderSummary';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../services/orderService';
import { calculateCartTotals } from '../utils/cartUtils';
import { OrderStorageError } from '../utils/orderStorage';
import './CheckoutPage.css';

export function CheckoutPage() {
  const notify = useToast();
  const { user } = useAuth();
  const { items, dispatch } = useCart();
  const [delivery, setDelivery] = useState(null);
  const reviewHeading = useRef(null);
  const pendingOrder = useRef(null);
  const order = useMutation({
    mutationFn: placeOrder,
    retry: false,
    networkMode: 'always', // The mock order runs locally, even offline.
    onError: () => {
      pendingOrder.current = null;
    },
  });

  useEffect(() => {
    return () => pendingOrder.current?.abort();
  }, []);

  useEffect(() => {
    if (delivery) reviewHeading.current?.focus();
  }, [delivery]);

  // Wait until the completed order is available before emptying the cart.
  useEffect(() => {
    if (!order.isSuccess) return;
    dispatch({ type: 'CLEAR_CART' });
    notify('Demo order placed.');
  }, [order.isSuccess, dispatch, notify]);

  function handlePlaceOrder() {
    if (!delivery || pendingOrder.current) return;
    // Block a second click before React renders the disabled button.
    const controller = new AbortController();
    pendingOrder.current = controller;
    order.mutate({ userId: user.id, items, delivery, signal: controller.signal });
  }

  function handleDeliveryEdit() {
    if (order.isError) order.reset();
    setDelivery(null);
  }

  if (order.isSuccess) {
    return <OrderConfirmation order={order.data} />;
  }

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <section className="container store-page">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title">Checkout</h1>
        <Link className="btn btn-outline" to="/cart">
          <ArrowLeft size={16} aria-hidden="true" /> Back to cart
        </Link>
      </header>

      <div className="checkout-layout">
        <div className="grid min-w-0 gap-6">
          <section className="store-panel">
            <h2>Contact information</h2>
            <p className="mt-2">Signed in as {user.username}</p>
            {user.email && <p className="checkout-note">{user.email}</p>}
          </section>

          <fieldset disabled={order.isPending} className="min-w-0">
            <DeliveryForm
              user={user}
              onReview={setDelivery}
              onEdit={handleDeliveryEdit}
            />
          </fieldset>
        </div>

        <div className="grid min-w-0 gap-6">
          <section className="store-panel">
            <h2>Items in your order</h2>
            <OrderItems items={items} />
          </section>
          <OrderSummary totals={calculateCartTotals(items)} />
          {!delivery && (
            <button type="submit" form="delivery-form" className="btn btn-primary">
              Review delivery details
            </button>
          )}
          <div>
            {delivery && (
              <section className="store-panel">
                <h2 ref={reviewHeading} tabIndex={-1}>Deliver to</h2>
                <DeliveryAddress delivery={delivery} />
                <p className="mt-3">{delivery.phone}</p>
                <p>{delivery.email}</p>
                {order.isError && (
                  <p className="checkout-error" role="alert">
                    {order.error instanceof OrderStorageError
                      ? order.error.message
                      : 'We couldn’t place your order. Please try again.'}
                    {' '}Your cart and delivery details are still here.
                  </p>
                )}
                <button
                  type="button"
                  className="btn btn-primary mt-4 w-full"
                  disabled={order.isPending}
                  onClick={handlePlaceOrder}
                >
                  {order.isPending ? 'Placing order…' : order.isError ? 'Retry order' : 'Place demo order'}
                </button>
              </section>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
