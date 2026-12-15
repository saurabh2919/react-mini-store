import { AnimatePresence, motion } from 'motion/react';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CircleCheck, X } from 'lucide-react';
import './ToastContext.css';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  // A new notification restarts the timer even when the message repeats.
  const notify = useCallback((message) => setToast({ message }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <span className="sr-only" role="status" aria-atomic="true">{toast?.message}</span>
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            className="toast-region"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <div className="toast-message" aria-hidden="true">
              <CircleCheck size={20} className="shrink-0" />
              {toast.message}
            </div>
            <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)}>
              <X size={18} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error('useToast must be used within a ToastProvider');
  return notify;
}
