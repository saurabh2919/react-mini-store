import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export function CheckoutPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <section className="container grid justify-items-center gap-4 py-12 text-center">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p>Checkout is coming soon. Your items are still in your cart.</p>
      <Link className="btn btn-primary" to="/cart">Back to cart</Link>
    </section>
  );
}
