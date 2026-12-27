"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { listCategories, listProducts } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Product } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          listCategories(),
          listProducts({ pageSize: 100 }),
        ]);
        if (!mounted) return;
        setCategories(["All", ...catRes.map((c) => c.name)]);
        setProducts(
          prodRes.items.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.description,
            price: Number(p.price),
            currency: p.currency as "INR",
            image: p.image,
            category: p.category.name,
            rating: Number(p.rating),
            reviewCount: p.reviewCount,
            variants: p.variants.map((v) => ({
              id: v.id,
              name: v.name,
              price: Number(v.price),
              stock: v.stock,
            })),
          })),
        );
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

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
                ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
                : "bg-white text-zinc-900 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800",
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
          className="flex-1 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          <p className="col-span-full text-zinc-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="col-span-full text-zinc-500">No products found.</p>
        ) : (
          filtered.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </section>
  );
}
