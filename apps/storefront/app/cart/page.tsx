"use client";

import Image from "next/image";
import { Skeleton, EmptyState } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { useCart, useRemoveCartItem, useClearCart } from "@/lib/queries";

export default function CartPage() {
  const { token } = useAuth();
  const { data: cart, isLoading, isError } = useCart(!!token);
  const removeItem = useRemoveCartItem();
  const clear = useClearCart();

  if (!token) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <EmptyState
          title="Please sign in to view your cart."
          action={{ label: "Sign in", href: "/auth/login" }}
        />
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Skeleton className="h-20 w-64" />
      </section>
    );
  }
  if (isError || !cart) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <EmptyState title="Failed to load cart." />
      </section>
    );
  }

  const total = cart.items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Your cart</h1>

      {cart.items.length === 0 ? (
        <div className="mt-12 text-center">
          <EmptyState
            title="Your cart is empty."
            action={{ label: "Browse products", href: "/products" }}
          />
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
                    onClick={() => removeItem.mutate(item.id)}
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
                ₹{total.toLocaleString("en-IN")}
              </p>
            </div>
            <Button variant="danger" onClick={() => clear.mutate()}>
              Clear cart
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
