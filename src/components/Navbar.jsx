import { useToast } from '../context/ToastContext';
import { useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LogOut, Menu, Search, ShoppingBag, ShoppingCart, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';
import { Skeleton } from './Skeleton';
import './Navbar.css';

const MotionLink = motion.create(Link);

export function Navbar() {
  const menuToggle = useRef(null);
  const reduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { searchQuery, setSearchQuery, clearSearch } = useSearch();
  const { isAuthenticated } = useAuth();
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const cartLabel = `Shopping cart with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;
  const navigate = useNavigate();
  const location = useLocation();

  function closeMobileMenu() {
    if (!mobileMenuOpen) return;
    setMobileMenuOpen(false);
    menuToggle.current?.focus();
  }

  function handleMenuKey(event) {
    if (event.key === 'Escape' && mobileMenuOpen) {
      event.preventDefault();
      closeMobileMenu();
    }
  }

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
            onClick={(event) => {
              event.currentTarget.form.querySelector('input').focus();
              clearSearch();
            }}
            aria-label="Clear search"
          >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </form>
    );
  }

  return (
    <header
      className="navbar-wrapper"
      onKeyDown={handleMenuKey}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileMenuOpen(false);
        }
      }}
    >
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
          {isAuthenticated && (
            <NavLink to="/orders" className={navLinkClass}>Orders</NavLink>
          )}
        </nav>

        {/* Desktop Search */}
        {renderSearchForm('navbar-search')}

        {/* Actions */}
        <div className="navbar-actions">
          <MotionLink
            to="/cart"
            onClick={closeMobileMenu}
            className="navbar-icon-btn"
            aria-label={cartLabel}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            title={cartLabel}
          >
            <ShoppingCart size={20} strokeWidth={1.9} />
            <motion.span
              key={itemCount}
              className="navbar-cart-badge"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            >
              {itemCount}
            </motion.span>
          </MotionLink>

          <div className="navbar-desktop-account">
            <NavbarAccount />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            ref={menuToggle}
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
      <div id="mobile-nav-drawer" inert={!mobileMenuOpen}>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="navbar-mobile-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeInOut' }}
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
                  {isAuthenticated && (
                    <NavLink
                      to="/orders"
                      className={({ isActive }) =>
                        isActive ? 'navbar-mobile-link navbar-mobile-link--active' : 'navbar-mobile-link'
                      }
                      onClick={closeMobileMenu}
                    >
                      Orders
                    </NavLink>
                  )}
                </nav>

                <NavbarAccount onNavigate={closeMobileMenu} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function NavbarAccount({ onNavigate }) {
  const notify = useToast();
  const { user, isRestoring, logout } = useAuth();
  const [failedImage, setFailedImage] = useState(null);

  function handleLogout() {
    logout();
    notify('You’re signed out.');
    onNavigate?.();
  }

  if (isRestoring) {
    return <Skeleton className="h-10 w-24 rounded-md" />;
  }

  if (!user) {
    return (
      <MotionLink
        to="/login"
        className="btn btn-primary w-full"
        onClick={onNavigate}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <User size={16} aria-hidden="true" />
        Sign In
      </MotionLink>
    );
  }

  const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.username;

  return (
    <div className="navbar-profile">
      <span className="navbar-avatar" aria-hidden="true">
        {user.image && failedImage !== user.image ? (
          <img src={user.image} alt="" onError={() => setFailedImage(user.image)} />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </span>
      <span className="truncate" title={name}>
        <span className="sr-only">Signed in as </span>
        {name}
      </span>
      <button
        type="button"
        className="navbar-icon-btn ml-auto shrink-0"
        aria-label="Sign out"
        title="Sign out"
        onClick={handleLogout}
      >
        <LogOut size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
