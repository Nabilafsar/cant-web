"use client";

import React, { createContext, useContext, useState } from "react";

export interface PackItem {
  id: "TRIO-06" | "TRIO-12" | "TRIO-24";
  name: string;
  badge?: string;
  cans: number;
  price: number;
  plasticAvoidedGrams: number;
  quantity: number;
}

export const PACK_CATALOG: Record<
  "TRIO-06" | "TRIO-12" | "TRIO-24",
  Omit<PackItem, "quantity">
> = {
  "TRIO-06": {
    id: "TRIO-06",
    name: "Starter Pack (6 Kaleng)",
    cans: 6,
    price: 120000,
    plasticAvoidedGrams: 150,
  },
  "TRIO-12": {
    id: "TRIO-12",
    name: "Crowd Favorite (12 Kaleng)",
    badge: "Paling Laris",
    cans: 12,
    price: 220000,
    plasticAvoidedGrams: 300,
  },
  "TRIO-24": {
    id: "TRIO-24",
    name: "Party / Stock Box (24 Kaleng)",
    badge: "Max Eco Impact",
    cans: 24,
    price: 400000,
    plasticAvoidedGrams: 600,
  },
};

interface CartContextType {
  items: PackItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addPackToCart: (packId: "TRIO-06" | "TRIO-12" | "TRIO-24") => void;
  updateQuantity: (packId: "TRIO-06" | "TRIO-12" | "TRIO-24", delta: number) => void;
  removeItem: (packId: "TRIO-06" | "TRIO-12" | "TRIO-24") => void;
  totalCans: number;
  totalBottlesSaved: number;
  totalPlasticGrams: number;
  subtotal: number;
  freeShippingThreshold: number;
  freeShippingProgress: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<PackItem[]>([
    {
      ...PACK_CATALOG["TRIO-12"],
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const addPackToCart = (packId: "TRIO-06" | "TRIO-12" | "TRIO-24") => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === packId);
      if (existing) {
        return prev.map((item) =>
          item.id === packId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...PACK_CATALOG[packId], quantity: 1 }];
    });
    openCart();
  };

  const updateQuantity = (
    packId: "TRIO-06" | "TRIO-12" | "TRIO-24",
    delta: number
  ) => {
    setItems((prev) => {
      return prev
        .map((item) => {
          if (item.id === packId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as PackItem[];
    });
  };

  const removeItem = (packId: "TRIO-06" | "TRIO-12" | "TRIO-24") => {
    setItems((prev) => prev.filter((item) => item.id !== packId));
  };

  const totalCans = items.reduce(
    (acc, item) => acc + item.cans * item.quantity,
    0
  );
  const totalBottlesSaved = totalCans;
  const totalPlasticGrams = items.reduce(
    (acc, item) => acc + item.plasticAvoidedGrams * item.quantity,
    0
  );
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const freeShippingThreshold = 200000;
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        addPackToCart,
        updateQuantity,
        removeItem,
        totalCans,
        totalBottlesSaved,
        totalPlasticGrams,
        subtotal,
        freeShippingThreshold,
        freeShippingProgress,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
