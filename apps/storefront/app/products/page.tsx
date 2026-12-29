"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { Skeleton, EmptyState } from "@/components/ui";
import { useCategories, useProducts } from "@/lib/queries";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const { data: products = [], isLoading } = useProducts();
  const { data: categories = ["All"] } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Products</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        {filtered.length} product(s) available
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setSelectedCategory(c)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition",
              selectedCategory === c
                ? "bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse"
                : "border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 flex gap-2">
        <input
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white text-zinc-900 focus:outline-none focus:ring-2 focus:ring-black dark:bg-zinc-900 dark:text-white dark:focus:ring-white"
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-[420px]" />
          ))
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No products found."
            description="Try adjusting your filters or search."
            action={{ label: "Browse products", href: "/products" }}
          />
        ) : (
          filtered.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </section>
  );
}
