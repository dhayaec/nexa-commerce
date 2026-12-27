import type { Product } from "@/types/product";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  return (
    <article
      className={cn(
        "relative rounded-lg border border-black/8 bg-white p-4 shadow-sm dark:border-white/14 dark:bg-zinc-900",
        className,
      )}
    >
      <Image
        fill
        src={product.image}
        alt={product.name}
        className="rounded-md object-contain bg-zinc-100 dark:bg-zinc-800"
        sizes="(max-width: 768px) 100vw, 25vw"
      />
      <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{product.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-bold">₹{product.price.toLocaleString("en-IN")}</span>
        <span className="text-sm text-zinc-500">★ {product.rating} ({product.reviewCount})</span>
      </div>
      <span className="mt-2 inline-block text-xs text-zinc-500">{product.category}</span>
    </article>
  );
}