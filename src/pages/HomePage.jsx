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
          <Sparkles size={14} />
          <span>New Collection</span>
        </span>

        <h1 className="home-title">
          Everyday essentials, designed with quiet simplicity.
        </h1>

        <p className="home-subtitle">
          Welcome to Vela. Explore a curated selection of modern products
          crafted for daily life. Full catalog, search, cart, and checkout are
          coming up next.
        </p>

        <div className="home-actions">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/products" className="btn btn-primary home-cta">
              <span>Browse Products</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
