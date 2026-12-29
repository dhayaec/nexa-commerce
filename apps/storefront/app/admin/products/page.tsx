"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  useAdminProducts,
  useAdminCategories,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
} from "@/lib/queries";

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z
    .string()
    .min(1, "Price is required")
    .regex(/^\d+(\.\d+)?$/, "Invalid price"),
  image: z.string().optional(),
  categoryId: z.string().min(1, "Category is required"),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function AdminProductsPage() {
  const { data: products = [], isLoading } = useAdminProducts();
  const { data: categories = [], isLoading: categoriesLoading } =
    useAdminCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: "",
      image: "",
      categoryId: "",
    },
  });

  const onSubmit = async (values: ProductFormValues) => {
    setError("");
    try {
      await createProduct.mutateAsync({
        name: values.name,
        description: values.description ?? "",
        price: Number(values.price),
        image: values.image ?? "",
        categoryId: values.categoryId,
      });
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create product");
    }
  };

  const onUpdateSubmit = async (values: ProductFormValues) => {
    setError("");
    if (!editingId) return;
    try {
      await updateProduct.mutateAsync({
        id: editingId,
        data: {
          name: values.name,
          description: values.description ?? "",
          price: values.price ? Number(values.price) : undefined,
          image: values.image ?? "",
          categoryId: values.categoryId,
        },
      });
      setEditingId(null);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update product");
    }
  };

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct.mutateAsync(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete product");
    }
  }

  if (isLoading || categoriesLoading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-zinc-500 dark:text-zinc-400">Loading…</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Admin Products</h1>
        <Link
          href="/admin"
          className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
        >
          Back to dashboard
        </Link>
      </div>

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mb-8 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Add product
          </h2>
          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Name
              </label>
              <input
                {...form.register("name")}
                required
                className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />
              {form.formState.errors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Description
              </label>
              <input
                {...form.register("description")}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Price
              </label>
              <input
                {...form.register("price")}
                type="number"
                step="0.01"
                className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />
              {form.formState.errors.price && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {form.formState.errors.price.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Image URL
              </label>
              <input
                {...form.register("image")}
                type="url"
                className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Category
              </label>
              <select
                {...form.register("categoryId")}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              >
                <option value="">Select a category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {form.formState.errors.categoryId && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {form.formState.errors.categoryId.message}
                </p>
              )}
            </div>
          </div>
          <button
            type="submit"
            disabled={createProduct.isPending}
            className="w-auto py-2 px-4 rounded-lg bg-primary text-primary-inverse font-medium disabled:opacity-50 hover:bg-primary-hover dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover"
          >
            {createProduct.isPending ? "Creating…" : "Create product"}
          </button>
        </form>
      </FormProvider>

      {editingId && (
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onUpdateSubmit)}
            className="mb-8 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
          >
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              Edit product
            </h2>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="text-sm text-red-600 dark:text-red-400 underline underline-offset-4 hover:text-red-800 dark:hover:text-red-300"
            >
              Cancel
            </button>
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                {error}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Name
                </label>
                <input
                  {...form.register("name")}
                  required
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                />
                {form.formState.errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Description
                </label>
                <input
                  {...form.register("description")}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Price
                </label>
                <input
                  {...form.register("price")}
                  type="number"
                  step="0.01"
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                />
                {form.formState.errors.price && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {form.formState.errors.price.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Image URL
                </label>
                <input
                  {...form.register("image")}
                  type="url"
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Category
                </label>
                <select
                  {...form.register("categoryId")}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                >
                  <option value="">Select a category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                {form.formState.errors.categoryId && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {form.formState.errors.categoryId.message}
                  </p>
                )}
              </div>
            </div>
            <button
              type="submit"
              disabled={updateProduct.isPending}
              className="w-auto py-2 px-4 rounded-lg bg-primary text-primary-inverse font-medium disabled:opacity-50 hover:bg-primary-hover dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover"
            >
              {updateProduct.isPending ? "Updating…" : "Update product"}
            </button>
          </form>
        </FormProvider>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th className="pb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Name
              </th>
              <th className="pb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Price
              </th>
              <th className="pb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Category
              </th>
              <th className="pb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b border-zinc-100 dark:border-zinc-800/50"
              >
                <td className="py-3 text-zinc-900 dark:text-white">{p.name}</td>
                <td className="py-3 text-zinc-900 dark:text-white">
                  `${p.price} ${p.currency}`
                </td>
                <td className="py-3 text-zinc-900 dark:text-white">
                  {p.category}
                </td>
                <td className="py-3">
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(p.id);
                        form.setValues({
                          name: p.name,
                          description: p.description,
                          price: String(p.price),
                          image: p.image,
                          categoryId: p.categoryId,
                        });
                      }}
                      className="mr-2 py-1 px-2 rounded text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      className="py-1 px-2 rounded text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs"
                    >
                      Delete
                    </button>
                  </>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
