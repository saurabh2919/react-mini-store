import { ToastProvider } from '../context/ToastContext';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import './MainLayout.css';

export function MainLayout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const main = useRef(null);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    // Typing in the navbar can navigate to the catalog mid-search.
    if (document.activeElement?.type === 'search') return;
    main.current.focus({ preventScroll: true });
    main.current.scrollIntoView({ block: 'start' });
  }, [pathname]);

  return (
    <ToastProvider>
      <div className="main-layout">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main ref={main} id="main-content" className="main-content" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
