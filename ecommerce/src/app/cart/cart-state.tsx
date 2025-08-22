"use client";

import { createContext, useContext, useMemo, useReducer, ReactNode } from "react";

export interface CartItem {
  productId: number;
  title: string;
  priceCents: number;
  imageUrl: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD"; payload: CartItem }
  | { type: "REMOVE"; payload: { productId: number } }
  | { type: "CLEAR" };

const CartContext = createContext<{
  state: CartState;
  add: (item: CartItem) => void;
  remove: (productId: number) => void;
  clear: () => void;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.productId === action.payload.productId);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === action.payload.productId ? { ...i, quantity: i.quantity + action.payload.quantity } : i
          ),
        };
      }
      return { items: [...state.items, action.payload] };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.productId !== action.payload.productId) };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const api = useMemo(
    () => ({
      state,
      add: (item: CartItem) => dispatch({ type: "ADD", payload: item }),
      remove: (productId: number) => dispatch({ type: "REMOVE", payload: { productId } }),
      clear: () => dispatch({ type: "CLEAR" }),
    }),
    [state]
  );

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}