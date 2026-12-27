"use client";

import { use } from "react";

export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import { useProduct } from "@/lib/queries";
import { ProductDetail } from "@/components/product-detail";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: product, isLoading, isError } = useProduct(slug);

  if (isError) return notFound();
  if (isLoading || !product) return null;

  return <ProductDetail product={product} />;
}
