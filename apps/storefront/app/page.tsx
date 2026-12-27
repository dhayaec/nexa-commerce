import Link from "next/link";
import { listProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/types/product";

export default async function Home() {
  let products: Product[] = [];
  try {
    const { items } = await listProducts({ pageSize: 3 });
    products = items.map((p) => ({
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
    }));
  } catch {
    products = [];
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">NexaCommerce</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          An AI-powered e-commerce platform. Find the right product, compare specs, and shop with confidence.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-full bg-foreground px-6 py-2 text-sm font-medium text-background"
        >
          Browse products
        </Link>
      </div>
      <h2 className="mb-4 text-2xl font-semibold">Featured products</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
