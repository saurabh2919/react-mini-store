import { Link } from 'react-router-dom';

export function OrderHistoryPage() {
  return (
    <section className="container grid justify-items-center gap-4 py-12 text-center">
      <h1 className="text-3xl font-bold">Order history</h1>
      <p>Order history is coming soon.</p>
      <Link className="btn btn-primary" to="/products">Browse products</Link>
    </section>
  );
}
