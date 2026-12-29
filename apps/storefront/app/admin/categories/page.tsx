"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  useAdminCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "@/lib/queries";
import { Button, Input } from "@/components/ui";

const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

export default function AdminCategoriesPage() {
  const { data: categories = [], isLoading } = useAdminCategories();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (values: CategoryFormValues) => {
    setError("");
    try {
      await createCategory.mutateAsync({ name: values.name });
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create category",
      );
    }
  };

  const onUpdateSubmit = async (values: CategoryFormValues) => {
    setError("");
    if (!editingId) return;
    try {
      await updateCategory.mutateAsync({
        id: editingId,
        data: { name: values.name },
      });
      setEditingId(null);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update category",
      );
    }
  };

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this category?")) return;
    try {
      await deleteCategory.mutateAsync(id);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete category",
      );
    }
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-zinc-500 dark:text-zinc-400">Loading categories…</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Admin Categories</h1>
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
            Add category
          </h2>
          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Input label="Name" {...form.register("name")} required />
              {form.formState.errors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
          </div>
          <Button type="submit" disabled={createCategory.isPending} size="lg">
            {createCategory.isPending ? "Creating…" : "Create category"}
          </Button>
        </form>
      </FormProvider>

      {editingId && (
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onUpdateSubmit)}
            className="mb-8 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
          >
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              Edit category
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
                <Input label="Name" {...form.register("name")} required />
                {form.formState.errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
            </div>
            <Button type="submit" disabled={updateCategory.isPending} size="lg">
              {updateCategory.isPending ? "Updating…" : "Update category"}
            </Button>
          </form>
        </FormProvider>
      )}

      {categories.length === 0 && !editingId ? (
        <div className="mt-12 text-center">
          <p className="text-zinc-500 dark:text-zinc-400">No categories yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800">
                <th className="pb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  Name
                </th>
                <th className="pb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-zinc-100 dark:border-zinc-800/50"
                >
                  <td className="py-3 text-zinc-900 dark:text-white">
                    {c.name}
                  </td>
                  <td className="py-3">
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(c.id);
                          form.setValues({ name: c.name });
                        }}
                        className="mr-2 py-1 px-2 rounded text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id)}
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
      )}
    </section>
  );
}
