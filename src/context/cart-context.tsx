import React, { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import type { ColorOption } from '../data/products';

export interface CartProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  color?: ColorOption;
}

export interface CartItem extends CartProduct {
  qty: number;
  /** Unique per product+color combo so different colors of the same bag are separate lines. */
  lineId: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: CartProduct, qty?: number) => void;
  removeFromCart: (lineId: string) => void;
  updateQty: (lineId: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'bloom-cart-items';

const lineIdFor = (product: CartProduct) => `${product.id}::${product.color?.name ?? 'default'}`;

const loadStoredCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Basic shape check so a corrupted/old-format value can't crash the app.
    return parsed.filter(
      (item): item is CartItem =>
        item && typeof item.id === 'string' && typeof item.qty === 'number' && typeof item.lineId === 'string'
    );
  } catch {
    return [];
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  // Persist on every change, including if the tab is backgrounded to jump
  // into WhatsApp — the whole point is the cart survives that trip.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can fail (private browsing, quota) — not fatal, cart just
      // won't persist this session.
    }
  }, [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback((product: CartProduct, qty: number = 1) => {
    const lineId = lineIdFor(product);
    setItems((prev) => {
      const existing = prev.find((item) => item.lineId === lineId);
      if (existing) {
        return prev.map((item) =>
          item.lineId === lineId ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty, lineId }];
    });
    setIsOpen(true);
  }, []);

  const removeFromCart = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((item) => item.lineId !== lineId));
  }, []);

  const updateQty = useCallback((lineId: string, qty: number) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((item) => item.lineId !== lineId);
      return prev.map((item) => (item.lineId === lineId ? { ...item, qty } : item));
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const cartCount = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);
  const cartTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.qty * item.price, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    isOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
