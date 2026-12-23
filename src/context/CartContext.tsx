import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { CartItem, Product } from '../types';


interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, quantity?: number, selectedVariant?: string, openCart?: boolean) => void;
  removeFromCart: (productId: string, selectedVariant?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedVariant?: string) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = 'solara_cart_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, selectedVariant?: string, openCart = true) => {
      const defaultVariant =
        selectedVariant ||
        (product.variants[0]?.options[0] ? `${product.variants[0].label}: ${product.variants[0].options[0]}` : undefined);

      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.selectedVariant === defaultVariant
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            quantity,
            selectedVariant: defaultVariant,
          },
        ];
      });
      if (openCart) setIsDrawerOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((productId: string, selectedVariant?: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.selectedVariant === selectedVariant))
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, selectedVariant?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, selectedVariant);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.selectedVariant === selectedVariant
            ? { ...i, quantity }
            : i
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}