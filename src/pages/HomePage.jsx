import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import './HomePage.css';

export function HomePage() {
  return (
    <section className="container home-page">
      <motion.div
        className="home-hero"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <span className="home-badge">
          <Sparkles size={14} aria-hidden="true" />
          <span>Vela demo store</span>
        </span>

        <h1 className="home-title">
          Everyday essentials for home, work and play.
        </h1>

        <p className="home-subtitle">
          Browse groceries, furniture and tech. Try checkout with sample details
          and see your demo orders in this browser. No payment is required.
        </p>

        <div className="home-actions">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/products" className="btn btn-primary home-cta">
              <span>Browse products</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
