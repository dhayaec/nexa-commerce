"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkout } from "@/lib/api";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";

export default function CheckoutPage() {
  const { token } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  async function handleCheckout() {
    if (!token) {
      router.push("/auth/login");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const order = await checkout();
      setOrderId(order.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (orderId) {
    return (
      <section className="mx-auto max-w-md px-6 py-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Order confirmed ✓</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Thank you for your order. Order #{orderId.slice(0, 8)}
        </p>
        <Link
          href="/orders"
          className="mt-6 inline-block rounded-full bg-black px-6 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100"
        >
          View my orders
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Checkout</h1>

      {!token && (
        <div className="mb-6 p-3 rounded-lg bg-amber-50 text-amber-700 text-sm">
          You need to sign in before placing an order.
        </div>
      )}

      {error && (
        <div className="mb-6 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-3">
        <p className="text-zinc-600 dark:text-zinc-400">
          Review your cart and confirm the order. Once placed, stock will be
          reserved for the selected items.
        </p>

        <button
          onClick={handleCheckout}
          disabled={submitting || !token}
          className="w-full py-3 rounded-lg bg-black text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100"
        >
          {submitting ? "Placing order…" : "Confirm order"}
        </button>

        <p className="mt-6 text-sm text-center text-zinc-500 dark:text-zinc-400">
          Not ready yet?{" "}
          <Link
            href="/cart"
            className="font-medium underline underline-offset-4"
          >
            Go back to cart
          </Link>
        </p>
      </div>
    </section>
  );
}
