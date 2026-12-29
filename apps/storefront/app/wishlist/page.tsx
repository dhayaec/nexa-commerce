"use client";

import Image from "next/image";
import { Skeleton, EmptyState } from "@/components/ui";
import { useAuth } from "@/contexts/auth-context";
import {
  useWishlist,
  useAddToCart,
  useRemoveFromWishlist,
} from "@/lib/queries";
import type { WishlistItem } from "@/lib/api";

export default function WishlistPage() {
  const { token } = useAuth();
  const wishlist = useWishlist(!!token);
  const addToCart = useAddToCart();
  const removeFromWishlist = useRemoveFromWishlist();
  const items: WishlistItem[] = wishlist.data ?? [];

  if (!token) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <EmptyState
          title="Please sign in to view your wishlist."
          action={{ label: "Sign in", href: "/auth/login" }}
        />
      </section>
    );
  }

  if (wishlist.isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-64" />
        ))}
      </section>
    );
  }

  if (wishlist.isError) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20">
        <EmptyState title="Failed to load wishlist." />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Your wishlist</h1>

      {items.length === 0 ? (
        <div className="mt-12 text-center">
          <EmptyState
            title="Your wishlist is empty."
            description="Add products to your wishlist from the product page."
            action={{ label: "Browse products", href: "/products" }}
          />
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6">
            {items.map((item) => {
              const product = item.product;
              const variant = product.variants[0];
              const price = variant
                ? Number(variant.price)
                : Number(product.price);
              return (
                <div
                  key={item.productId}
                  className="flex items-center gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6 last:border-0"
                >
                  <div className="relative w-24 h-24 shrink-0">
                    <Image
                      fill
                      src={product.image}
                      alt={product.name}
                      className="object-cover rounded-lg bg-zinc-100 dark:bg-zinc-800"
                      sizes="72px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {product.category.name}
                    </p>
                    <p className="mt-1 font-medium">
                      ₹{price.toLocaleString("en-IN")}
                    </p>
                    {!product.isActive && (
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                        Unavailable
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        addToCart.mutate({
                          productId: product.id,
                          variantId: variant?.id ?? null,
                          quantity: 1,
                        })
                      }
                      disabled={addToCart.isPending || !product.isActive}
                      className="px-4 py-2 rounded-lg text-sm font-medium transition bg-primary text-primary-inverse hover:bg-primary-hover dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {addToCart.isPending ? "Adding…" : "Add to cart"}
                    </button>
                    <button
                      onClick={() => removeFromWishlist.mutate(product.id)}
                      className="text-sm text-red-600 underline underline-offset-4 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
