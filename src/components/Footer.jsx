import { Link } from 'react-router-dom';
import { Globe, Mail, MessageCircle, ShoppingBag } from 'lucide-react';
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
            Thoughtfully curated everyday essentials, built for modern living.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <h3 className="footer-heading">Explore</h3>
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

        <div className="footer-social-col">
          <h3 className="footer-heading">Connect</h3>
          <div className="footer-socials">
            <a
              href="#website"
              className="footer-social-link"
              aria-label="Website"
              onClick={(e) => e.preventDefault()}
            >
              <Globe size={18} />
            </a>
            <a
              href="#community"
              className="footer-social-link"
              aria-label="Community"
              onClick={(e) => e.preventDefault()}
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="#email"
              className="footer-social-link"
              aria-label="Email support"
              onClick={(e) => e.preventDefault()}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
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
