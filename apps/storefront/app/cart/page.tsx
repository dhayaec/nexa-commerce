"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getCart, removeCartItem, clearCart, type CartItem } from "@/lib/api";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";

export default function CartPage() {
  const { token } = useAuth();
  const [cart, setCart] = useState<{
    id: string;
    items: CartItem[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!token) {
        setError("Please sign in to view your cart.");
        setLoading(false);
        return;
      }
      try {
        const c = await getCart();
        if (!mounted) return;
        setCart({ id: c.id, items: c.items });
      } catch {
        if (!mounted) return;
        setError("Failed to load cart.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [token]);

  const total = cart?.items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  if (loading) return <p className="mx-auto max-w-6xl px-6 py-20 text-zinc-500">Loading cart…</p>;
  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-zinc-500">{error}</p>
        <Link href="/auth/login" className="mt-4 inline-block text-sm underline underline-offset-4">
          Sign in
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Your cart</h1>

      {!cart || cart.items.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-zinc-500">Your cart is empty.</p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-full bg-black px-6 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6"
              >
                <div className="relative w-24 h-24">
                  <Image
                    fill
                    src={item.product.image}
                    alt={item.product.name}
                    className="object-cover rounded-lg bg-zinc-100 dark:bg-zinc-800"
                    sizes="72px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{item.product.name}</h3>
                  {item.variant && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {item.variant.name}
                    </p>
                  )}
                  <p className="mt-1 font-medium">
                    ₹{Number(item.product.price).toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => removeCartItem(item.id)}
                    className="text-sm text-red-600 underline underline-offset-4 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <div>
              <p className="text-lg font-bold">Total</p>
              <p className="text-2xl font-bold">
                ₹{total?.toLocaleString("en-IN")}
              </p>
            </div>
            <button
              onClick={clearCart}
              className="text-sm text-red-600 underline underline-offset-4 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </section>
  );
}
