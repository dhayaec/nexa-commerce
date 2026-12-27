import dotenv from "dotenv";
dotenv.config();

const API_BASE = process.env.API_BASE_URL ?? "http://localhost:4000";

export interface ApiProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  currency: string;
  image: string;
  category: { name: string };
  rating: string;
  reviewCount: number;
  variants: Array<{ id: string; name: string; price: string; stock: number }>;
}

export async function listProducts(search?: string): Promise<ApiProduct[]> {
  const url = new URL(`${API_BASE}/products`);
  url.searchParams.set("pageSize", "50");
  if (search) url.searchParams.set("search", search);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API ${res.status}`);
  const data = (await res.json()) as { items: ApiProduct[] };
  return data.items ?? [];
}

export async function getProduct(slug: string): Promise<ApiProduct | null> {
  const res = await fetch(`${API_BASE}/products/slug/${slug}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status}`);
  return (await res.json()) as ApiProduct;
}
