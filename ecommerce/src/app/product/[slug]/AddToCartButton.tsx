"use client";

import { useCart } from "@/app/cart/cart-state";

export default function AddToCartButton(props: {
  productId: number;
  title: string;
  priceCents: number;
  imageUrl: string;
}) {
  const { add } = useCart();

  return (
    <button
      type="button"
      onClick={() => add({ productId: props.productId, title: props.title, priceCents: props.priceCents, imageUrl: props.imageUrl, quantity: 1 })}
      className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
    >
      Add to Cart
    </button>
  );
}