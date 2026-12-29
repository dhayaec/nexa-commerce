"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useAddToCart } from "@/lib/queries";
import { WishlistToggleButton } from "@/components/wishlist-toggle-button";
import type { Product } from "@/types/product";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const addToCart = useAddToCart();
  const variant = product.variants[0];

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-lg border border-border bg-white p-4 shadow-sm transition hover:shadow-md dark:border-white/14 dark:bg-zinc-900",
        className,
      )}
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square w-full overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
          <Image
            fill
            src={product.image}
            alt={product.name}
            className="object-contain transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
          <WishlistToggleButton
            product={product}
            className="absolute top-2 right-2 z-10"
          />
        </div>
      </Link>
      <div className="mt-3 flex flex-1 flex-col gap-1">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="text-base font-semibold leading-tight line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-zinc-500">★ {product.rating}</span>
        </div>
      </div>
      <button
        type="button"
        disabled={!variant || addToCart.isPending}
        onClick={() =>
          variant &&
          addToCart.mutate({
            productId: product.id,
            variantId: variant.id,
            quantity: 1,
          })
        }
        className="mt-3 w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-inverse transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover"
      >
        {addToCart.isPending ? "Adding…" : "Add to cart"}
      </button>
    </article>
  );
}
