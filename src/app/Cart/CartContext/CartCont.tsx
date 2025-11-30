"use client";

import React, { createContext, useContext, useState } from "react";

type CartItem = {
  key: string;
  name: string;
  image: string;
  quantity: number;          // always there (defaults to 1 in code)
  size?: string | null;      // optional
  color?: string | null;     // optional
};


type CartContextType = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (key: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setItems(prev => {
      // merge same product/size/color instead of duplicate lines
      const existingIndex = prev.findIndex(
        i =>
          i.key === item.key &&
          i.size === item.size &&
          i.color === item.color
      );

      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + item.quantity,
        };
        return updated;
      }

      return [...prev, item];
    });
  };

  const removeFromCart = (key: string) => {
    setItems(prev => prev.filter(i => i.key !== key));
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
