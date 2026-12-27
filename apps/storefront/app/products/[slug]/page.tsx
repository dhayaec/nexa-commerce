"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import { ProductDetail } from "@/components/product-detail";
import type { Product } from "@/types/product";

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const [product, setProduct] = useState<Product | null>(null);
  const [notFoundPage, setNotFound] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const p = await getProduct(params.slug);
        if (!mounted) return;
        setProduct(p);
      } catch {
        if (!mounted) return;
        setNotFound(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [params.slug]);

  if (notFoundPage) return notFound();
  if (!product) return null;

  return <ProductDetail product={product} />;
}
