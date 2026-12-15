import { motion } from 'motion/react';
import { ToastProvider } from '../context/ToastContext';
import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { ProductGallery } from './ProductGallery';
import { ProductInfo } from './ProductInfo';
import './QuickView.css';

export function QuickView({ product, onClose }) {
  const dialog = useRef(null);
  const { search } = useLocation();

  useEffect(() => {
    const modal = dialog.current;
    if (!product) {
      modal.close();
    } else if (!modal.open) {
      modal.showModal();
      modal.scrollTop = 0;
    }
  }, [product]);

  return (
    <dialog
      ref={dialog}
      className="quick-view"
      aria-label={product?.title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      {product && (
        <motion.div
          className="quick-view-panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16 }}
        >
          <header className="quick-view-header">
            <span>Quick view</span>
            <button type="button" aria-label="Close quick view" onClick={() => dialog.current.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          <ToastProvider>
            <div className="quick-view-content">
              <ProductGallery key={product.id} product={product} />
              <div>
                <ProductInfo product={product} preview />
                <Link
                  className="btn btn-outline mt-3 w-full"
                  to={`/products/${product.id}`}
                  state={{ catalogSearch: search }}
                >
                  View full details
                </Link>
              </div>
            </div>
          </ToastProvider>
        </motion.div>
      )}
    </dialog>
  );
}
