"use client";

import { EmptyState } from "@/components/ui";
import { useProducts } from "@/lib/queries";
import { useState } from "react";

export default function ComparePage() {
  const { data: products = [] } = useProducts();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 4
          ? [...prev, id]
          : prev,
    );
  };

  const chosen = products.filter((p) => selected.includes(p.id));

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-6">
        Compare products
      </h1>

      <div className="mb-8">
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
          Select up to 4 products to compare.
        </p>
        <div className="flex flex-wrap gap-2">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => toggle(p.id)}
              className={`px-3 py-1.5 rounded-full border text-sm transition ${
                selected.includes(p.id)
                  ? "bg-primary text-primary-inverse border-primary"
                  : "border-zinc-200 dark:border-zinc-800 hover:bg-secondary"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {chosen.length === 0 ? (
        <EmptyState title="Select products above to compare." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left p-3 border-b border-zinc-200 dark:border-zinc-800">
                  Attribute
                </th>
                {chosen.map((p) => (
                  <th
                    key={p.id}
                    className="text-left p-3 border-b border-zinc-200 dark:border-zinc-800 min-w-[180px]"
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border-b border-zinc-100 dark:border-zinc-800 font-medium">
                  Price
                </td>
                {chosen.map((p) => (
                  <td
                    key={p.id}
                    className="p-3 border-b border-zinc-100 dark:border-zinc-800"
                  >
                    ₹{p.price.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 border-b border-zinc-100 dark:border-zinc-800 font-medium">
                  Category
                </td>
                {chosen.map((p) => (
                  <td
                    key={p.id}
                    className="p-3 border-b border-zinc-100 dark:border-zinc-800"
                  >
                    {p.category}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 border-b border-zinc-100 dark:border-zinc-800 font-medium">
                  Rating
                </td>
                {chosen.map((p) => (
                  <td
                    key={p.id}
                    className="p-3 border-b border-zinc-100 dark:border-zinc-800"
                  >
                    {p.rating} ({p.reviewCount} reviews)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 border-b border-zinc-100 dark:border-zinc-800 font-medium">
                  Variants
                </td>
                {chosen.map((p) => (
                  <td
                    key={p.id}
                    className="p-3 border-b border-zinc-100 dark:border-zinc-800"
                  >
                    {p.variants
                      .map((v) => `${v.name} (₹${v.price})`)
                      .join(", ")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-medium">Description</td>
                {chosen.map((p) => (
                  <td key={p.id} className="p-3">
                    {p.description}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
