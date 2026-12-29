"use client";

import Link from "next/link";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { useAddToCart } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { WishlistToggleButton } from "@/components/wishlist-toggle-button";

export function ProductDetail({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants[0] ?? null,
  );
  const addToCart = useAddToCart();
  const [added, setAdded] = useState(false);

  const price = selectedVariant?.price ?? product.price;

  async function handleAddToCart() {
    if (!selectedVariant) return;
    try {
      await addToCart.mutateAsync({
        productId: product.id,
        variantId: selectedVariant.id,
        quantity: 1,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/products"
        className="inline-block mb-4 text-sm text-zinc-500 hover:underline"
      >
        ← Back to products
      </Link>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative">
          <Image
            fill
            src={product.image}
            alt={product.name}
            className="rounded-xl object-cover bg-zinc-100 dark:bg-zinc-800"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <WishlistToggleButton
            product={product}
            className="absolute top-4 right-4 z-10"
          />
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            {product.description}
          </p>
          <div className="mt-2">
            <span className="text-2xl font-bold">
              ₹{price.toLocaleString("en-IN")}
            </span>
          </div>

          {product.variants.length > 1 && (
            <div className="mt-6 flex flex-col gap-3">
              <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                Select variant
              </h2>
              <div className="flex gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={cn(
                      "flex flex-col items-center gap-1 px-4 py-2 rounded-lg border text-sm font-medium transition",
                      selectedVariant?.id === variant.id
                        ? "border-primary bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse"
                        : "border-border text-zinc-600 dark:text-zinc-400 hover:border-zinc-800 dark:hover:border-zinc-700",
                    )}
                  >
                    <span>{variant.name}</span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-500">
                      ₹{variant.price.toLocaleString("en-IN")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={addToCart.isPending || added}
              className={cn(
                "flex-1 px-6 py-3 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed",
                addToCart.isPending || added
                  ? "bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                  : "bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse hover:bg-primary-hover dark:hover:bg-primary-hover",
              )}
            >
              {addToCart.isPending
                ? "Adding…"
                : added
                  ? "Added ✓"
                  : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

type ProductVariant = {
  id: string;
  name: string;
  price: number;
  stock: number;
};
