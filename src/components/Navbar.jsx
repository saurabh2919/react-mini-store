import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, ShoppingBag, ShoppingCart, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';
import './Navbar.css';

const CartLink = motion.create(Link);

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { searchQuery, setSearchQuery, clearSearch } = useSearch();
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const cartLabel = `Shopping cart with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;
  const navigate = useNavigate();
  const location = useLocation();

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    isActive ? 'navbar-link navbar-link--active' : 'navbar-link';

  function handleSearchChange(event) {
    const nextValue = event.target.value;
    setSearchQuery(nextValue);

    if (nextValue.trim().length > 0 && location.pathname !== '/products') {
      navigate('/products');
    }
  }

  function handleSearchSubmit(event, isMobile = false) {
    event.preventDefault();
    if (location.pathname !== '/products') {
      navigate('/products');
    }
    if (isMobile) {
      closeMobileMenu();
    }
  }

  function renderSearchForm(className, isMobile = false) {
    return (
      <form
        className={className}
        role="search"
        onSubmit={(event) => handleSearchSubmit(event, isMobile)}
      >
        <Search size={16} className="navbar-search-icon" aria-hidden="true" />
        <input
          type="search"
          className="navbar-search-input"
          placeholder="Search products..."
          aria-label="Search products"
          value={searchQuery}
          onChange={handleSearchChange}
        />
        {searchQuery && (
          <button
            type="button"
            className="navbar-search-clear"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </form>
    );
  }

  return (
    <header className="navbar-wrapper">
      <div className="container navbar">
        {/* Brand */}
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <motion.span
            className="navbar-brand-icon"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            <ShoppingBag size={18} strokeWidth={2.2} />
          </motion.span>
          <span className="navbar-brand-text">Vela</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
        </nav>

        {/* Desktop Search */}
        {renderSearchForm('navbar-search')}

        {/* Actions */}
        <div className="navbar-actions">
          <CartLink
            to="/cart"
            onClick={closeMobileMenu}
            className="navbar-icon-btn"
            aria-label={cartLabel}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            title={cartLabel}
          >
            <ShoppingCart size={20} strokeWidth={1.9} />
            <span className="navbar-cart-badge">{itemCount}</span>
          </CartLink>

          <motion.button
            type="button"
            className="btn btn-primary navbar-login-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            title="Authentication will be added in Module 5"
          >
            <User size={16} strokeWidth={2} />
            <span>Sign In</span>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="navbar-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="navbar-mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            <div className="container navbar-mobile-content">
              {renderSearchForm('navbar-mobile-search', true)}

              <nav className="navbar-mobile-links" aria-label="Mobile navigation">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    isActive
                      ? 'navbar-mobile-link navbar-mobile-link--active'
                      : 'navbar-mobile-link'
                  }
                  onClick={closeMobileMenu}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    isActive
                      ? 'navbar-mobile-link navbar-mobile-link--active'
                      : 'navbar-mobile-link'
                  }
                  onClick={closeMobileMenu}
                >
                  Products
                </NavLink>
              </nav>

              <button
                type="button"
                className="btn btn-primary navbar-mobile-login"
                onClick={closeMobileMenu}
              >
                <User size={16} strokeWidth={2} />
                <span>Sign In</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
