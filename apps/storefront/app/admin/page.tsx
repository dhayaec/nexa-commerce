"use client";

import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";

export default function AdminPage() {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Manage products, categories, and your account.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/products"
          className="group block p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-800 dark:hover:border-white transition"
        >
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary">
            Products
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Add, edit, and remove products
          </p>
        </Link>
        <Link
          href="/admin/categories"
          className="group block p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-800 dark:hover:border-white transition"
        >
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary">
            Categories
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Organize your product catalog
          </p>
        </Link>
        <Link
          href="/admin/profile"
          className="group block p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-800 dark:hover:border-white transition"
        >
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary">
            Profile
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Change your password
          </p>
        </Link>
      </div>

      {user && (
        <div className="mt-10 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
          <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">
            Signed in as {user.email}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Role: {user.role}
          </p>
        </div>
      )}
    </section>
  );
}
