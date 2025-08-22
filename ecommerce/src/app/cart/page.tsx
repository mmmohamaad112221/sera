"use client";

import Image from "next/image";
import { useCart } from "@/app/cart/cart-state";

export default function CartPage() {
  const { state, remove, clear } = useCart();
  const subtotal = state.items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-semibold">Your Cart</h1>
        {state.items.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <ul className="divide-y border rounded">
            {state.items.map((item) => (
              <li key={item.productId} className="p-4 flex items-center gap-4">
                <div className="size-20 relative rounded border overflow-hidden">
                  <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                </div>
                <div className="font-semibold mr-4">${(item.priceCents * item.quantity / 100).toFixed(2)}</div>
                <button className="text-sm text-red-600 hover:underline" onClick={() => remove(item.productId)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        {state.items.length > 0 && (
          <button className="text-sm text-gray-600 hover:underline" onClick={clear}>Clear cart</button>
        )}
      </div>
      <aside className="space-y-4">
        <div className="border rounded p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Subtotal</span>
            <span className="font-semibold">${(subtotal / 100).toFixed(2)}</span>
          </div>
          {/* @ts-expect-error Server -> Client */}
          {require("./CheckoutButton").default()}
        </div>
      </aside>
    </div>
  );
}