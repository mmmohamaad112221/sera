"use client";

import { useCart } from "@/app/cart/cart-state";

export default function CheckoutButton() {
  const { state } = useCart();

  async function handleCheckout() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: state.items.map((i) => ({ title: i.title, priceCents: i.priceCents, quantity: i.quantity })),
      }),
    });

    const data = await res.json();
    if (data?.url) {
      window.location.href = data.url as string;
    }
  }

  return (
    <button
      className="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      disabled={state.items.length === 0}
      onClick={handleCheckout}
    >
      Checkout
    </button>
  );
}