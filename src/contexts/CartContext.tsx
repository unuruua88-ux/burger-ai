import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, Burger } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (burger: Burger) => void;
  removeFromCart: (burgerId: string) => void;
  updateQuantity: (burgerId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType>({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  getTotalPrice: () => 0,
  getTotalItems: () => 0
});

export const useCart = () => useContext(CartContext);

const STORAGE_KEY = 'burger-ai-cart';

const loadCart = (): CartItem[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCart);

  // Хуудас дахин ачаалахад сагс алга болохгүй
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (burger: Burger) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.burger.id === burger.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.burger.id === burger.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { burger, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (burgerId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.burger.id !== burgerId));
  };

  const updateQuantity = (burgerId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(burgerId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.burger.id === burgerId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.burger.totalPrice * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
