"use client";

import { useEffect, useState } from "react";
import { listOrders, type Order } from "@/lib/api";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!token) {
        setError("Please sign in to view your orders.");
        setLoading(false);
        return;
      }
      try {
        const data = await listOrders();
        if (!mounted) return;
        setOrders(data);
      } catch {
        if (!mounted) return;
        setError("Failed to load orders.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [token]);

  if (loading) return <p className="mx-auto max-w-6xl px-6 py-20 text-zinc-500">Loading orders…</p>;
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
      <h1 className="text-3xl font-bold tracking-tight">Your orders</h1>

      {orders.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-zinc-500">No orders yet.</p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-full bg-black px-6 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">Order #{order.id.slice(0, 8)}</h3>
                <span className="text-xs font-medium px-2 py-1 rounded-full border text-zinc-500 border-zinc-200 dark:text-zinc-400 dark:border-zinc-800 capitalize">
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Total</p>
                  <p className="font-semibold">
                    ₹{order.total.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Items</p>
                  <p className="font-semibold">{order.items.length}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Currency</p>
                  <p className="font-semibold">{order.currency}</p>
                </div>
              </div>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}×
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-zinc-900 dark:text-white">
                        {item.product.name}
                      </p>
                      {item.variant && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {item.variant.name}
                        </p>
                      )}
                    </div>
                    <span className="font-medium">
                      ₹{(Number(item.product.price) * item.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
