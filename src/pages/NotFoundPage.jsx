import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <section className="container not-found-page">
      <motion.div
        className="not-found-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <div className="not-found-code" aria-hidden="true">
          4<ShoppingBag size="0.85em" strokeWidth={1.6} />4
        </div>
        <h1 className="not-found-title">
          <span className="sr-only">404 — </span>Page not found
        </h1>
        <p className="not-found-text">
          This link may be outdated. Check the address or browse the catalog to find a product.
        </p>
        <div className="not-found-actions">
          <Link to="/products" className="btn btn-primary">
            Browse products <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn-outline">Return home</Link>
        </div>
      </motion.div>
    </section>
  );
}
