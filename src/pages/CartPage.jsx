import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartItem } from '../components/CartItem';
import { OrderSummary } from '../components/OrderSummary';
import { useCart } from '../context/CartContext';
import { calculateCartTotals } from '../utils/cartUtils';
import './CartPage.css';

export function CartPage() {
  const { items } = useCart();
  const isEmpty = items.length === 0;

  return (
    <section className="container cart-page">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1>Shopping cart</h1>
        {!isEmpty && (
          <Link className="btn btn-outline" to="/products">
            <ArrowLeft size={16} aria-hidden="true" /> Continue shopping
          </Link>
        )}
      </header>
      {isEmpty ? (
        <div className="cart-empty">
          <ShoppingBag size={40} color="var(--color-secondary)" aria-hidden="true" />
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <p>Browse the catalog and add a product to get started.</p>
          <Link className="btn btn-primary" to="/products">
            Browse products <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <div className="grid gap-4">
            <OrderSummary totals={calculateCartTotals(items)} />
            <Link className="btn btn-primary" to="/checkout">
              Proceed to checkout <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
