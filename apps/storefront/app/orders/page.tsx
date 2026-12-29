"use client";

import { EmptyState, Skeleton, Button } from "@/components/ui";
import { useAuth } from "@/contexts/auth-context";
import { useOrders, useCancelOrder } from "@/lib/queries";
export default function OrdersPage() {
  const { token } = useAuth();
  const { data: orders = [], isLoading, isError } = useOrders(!!token);
  const cancelOrderMutation = useCancelOrder();

  const handleCancel = async (id: string) => {
    if (
      !window.confirm(
        "Cancel this order? Restocked items will return to inventory.",
      )
    )
      return;
    await cancelOrderMutation.mutateAsync(id);
  };

  if (!token) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <EmptyState
          title="Please sign in to view your orders."
          action={{ label: "Sign in", href: "/auth/login" }}
        />
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="space-y-4">
          <Skeleton className="h-24 w-64" />
          <Skeleton className="h-24 w-96" />
          <Skeleton className="h-24 w-full" />
        </div>
      </section>
    );
  }
  if (isError) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <EmptyState title="Failed to load orders." />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Your orders</h1>

      {orders.length === 0 ? (
        <div className="mt-12 text-center">
          <EmptyState
            title="No orders yet."
            action={{ label: "Browse products", href: "/products" }}
          />
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">
                  Order #{order.id.slice(0, 8)}
                </h3>
                <span className="text-xs font-medium px-2 py-1 rounded-full border text-zinc-500 border-zinc-200 dark:text-zinc-400 dark:border-zinc-800 capitalize">
                  {order.status}
                </span>
                {(order.status === "PENDING" ||
                  order.status === "CONFIRMED") && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCancel(order.id)}
                    disabled={cancelOrderMutation.isPending}
                  >
                    {cancelOrderMutation.isPending
                      ? "Cancelling..."
                      : "Cancel order"}
                  </Button>
                )}
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Total
                  </p>
                  <p className="font-semibold">
                    ₹{order.total.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Items
                  </p>
                  <p className="font-semibold">{order.items.length}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Currency
                  </p>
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
                      ₹
                      {(
                        Number(item.product.price) * item.quantity
                      ).toLocaleString("en-IN")}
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
