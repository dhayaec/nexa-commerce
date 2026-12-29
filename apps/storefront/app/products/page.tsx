"use client";

import { Suspense, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { Skeleton, EmptyState } from "@/components/ui";
import { useCategoryMap, useCategories, useProductSearch } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsContent />
    </Suspense>
  );
}

function ProductsSkeleton() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-[420px]" />
        ))}
      </div>
    </section>
  );
}

function ProductsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categoryIdParam = searchParams.get("categoryId") ?? "";
  const searchParam = searchParams.get("q") ?? "";

  const { data: categories = [] } = useCategories();
  const { data: categoryMap = {} } = useCategoryMap();
  const { data: products = [], isLoading } = useProductSearch(
    searchParam,
    categoryIdParam || undefined,
  );

  const categoriesWithAll = useMemo(() => ["All", ...categories], [categories]);

  function updateParams(next: { q?: string; categoryId?: string | null }) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.q !== undefined) {
      if (next.q) params.set("q", next.q);
      else params.delete("q");
    }
    if (next.categoryId !== undefined) {
      if (next.categoryId) params.set("categoryId", next.categoryId);
      else params.delete("categoryId");
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  const filtered = products;

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Products</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        {filtered.length} product(s) available
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {categoriesWithAll.map((c) => {
          const catId = c === "All" ? null : (categoryMap[c] ?? null);
          return (
            <button
              key={c}
              type="button"
              onClick={() => updateParams({ categoryId: catId })}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition",
                catId === categoryIdParam && categoryIdParam !== null
                  ? "bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse"
                  : catId === null && !categoryIdParam && !searchParam
                    ? "bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse"
                    : "border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800",
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex gap-2">
        <input
          type="text"
          placeholder="Search products…"
          value={searchParam}
          onChange={(e) => updateParams({ q: e.target.value })}
          className="flex-1 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white text-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-zinc-900 dark:text-white dark:focus:ring-white"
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
