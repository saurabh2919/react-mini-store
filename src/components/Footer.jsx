import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <Link to="/" className="footer-brand">
            <span className="footer-brand-icon">
              <ShoppingBag size={16} strokeWidth={2.2} />
            </span>
            <span className="footer-brand-text">Vela</span>
          </Link>
          <p className="footer-description">
            A practice store with simulated checkout. No payments or shipments.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-links">
            <li>
              <Link to="/" className="footer-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="footer-link">
                Products
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Shopping">
          <h2 className="footer-heading">Shopping</h2>
          <ul className="footer-links">
            <li><Link to="/cart" className="footer-link">Shopping cart</Link></li>
            <li><Link to="/orders" className="footer-link">Order history</Link></li>
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copyright">
            &copy; {CURRENT_YEAR} Vela Store. All rights reserved.
          </p>
          <p className="footer-tagline">Crafted with React &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
}
