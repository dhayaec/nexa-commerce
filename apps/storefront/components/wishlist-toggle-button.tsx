"use client";

import { Heart, HeartOff } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useAddToWishlist,
  useRemoveFromWishlist,
  useWishlist,
} from "@/lib/queries";
import { useAuth } from "@/contexts/auth-context";
import type { Product } from "@/types/product";

export function WishlistToggleButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const { token } = useAuth();
  const wishlist = useWishlist(!!token);
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();

  const wishlisted =
    wishlist.data?.some((item) => item.productId === product.id) ?? false;
  const isPending = addToWishlist.isPending || removeFromWishlist.isPending;

  async function handleToggle() {
    if (!token) return;
    if (wishlisted) {
      await removeFromWishlist.mutateAsync(product.id);
    } else {
      await addToWishlist.mutateAsync(product.id);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending || !token}
      aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "relative inline-flex items-center justify-center rounded-lg p-2 transition-colors disabled:opacity-50 disabled:pointer-events-none",
        wishlisted
          ? "bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse"
          : "bg-white dark:bg-zinc-900 border border-border dark:border-white/14 text-zinc-600 dark:text-zinc-300 hover:bg-secondary dark:hover:bg-zinc-800",
        className,
      )}
    >
      <span className="sr-only">
        {wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      </span>
      {isPending ? (
        <HeartOff className="w-5 h-5 animate-spin" />
      ) : wishlisted ? (
        <Heart className="w-5 h-5 fill-current" />
      ) : (
        <HeartOff className="w-5 h-5" />
      )}
    </button>
  );
}
