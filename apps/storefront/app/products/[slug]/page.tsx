"use client";

import { notFound } from "next/navigation";
import { useProduct } from "@/lib/queries";
import { ProductDetail } from "@/components/product-detail";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const { data: product, isLoading, isError } = useProduct(params.slug);

  if (isError) return notFound();
  if (isLoading || !product) return null;

  return <ProductDetail product={product} />;
}