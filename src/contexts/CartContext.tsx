import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product } from '../types';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (
    product: Product,
    quantity?: number,
    options?: { size?: string; color?: string },
  ) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'kb_cart_items';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = (
    product: Product,
    quantity = 1,
    options?: { size?: string; color?: string },
  ) => {
    const size = options?.size || product.sizes?.[0];
    const color = options?.color || product.colors?.[0];
    const variantKey = `${product.id}__${size || 'default'}__${color || 'default'}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === variantKey);
      if (existing) {
        return prev.map((item) =>
          item.id === variantKey
            ? { ...item, quantity: Math.min(product.stock || 99, item.quantity + quantity) }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: variantKey,
          product_id: product.id,
          name: product.name,
          name_bn: product.name_bn,
          price: product.price,
          regular_price: product.regular_price,
          image: product.image,
          quantity: Math.min(product.stock || 99, Math.max(1, quantity)),
          size,
          color,
          stock: product.stock || 99,
        },
      ];
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== itemId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.min(item.stock || 99, quantity) }
          : item,
      ),
    );
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => setItems([]);

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  return (
    <CartContext.Provider
      value={{ items, count, subtotal, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
