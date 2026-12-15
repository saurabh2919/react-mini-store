import { createContext, useContext, useEffect, useReducer } from 'react';
import { cartReducer } from '../reducers/cartReducer';
import { loadCart, saveCart } from '../utils/cartStorage';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, null, loadCart);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  return (
    <CartContext.Provider value={{ items, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (cart === null) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return cart;
}
