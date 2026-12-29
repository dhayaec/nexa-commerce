"use client";

import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/components/product-card";
import { useFeaturedProducts } from "@/lib/queries";

export default function Home() {
  const { data: products = [], isLoading } = useFeaturedProducts();

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">NexaCommerce</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          An AI-powered e-commerce platform. Find the right product, compare
          specs, and shop with confidence.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-full bg-primary px-6 py-2 text-sm font-medium text-primary-inverse hover:bg-primary-hover dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover"
        >
          Browse products
        </Link>
      </div>
      <h2 className="mb-4 text-2xl font-semibold">Featured products</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-[420px]" />
            ))
          : products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
