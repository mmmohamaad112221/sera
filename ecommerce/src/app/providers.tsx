"use client";

import { CartProvider } from "@/app/cart/cart-state";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}