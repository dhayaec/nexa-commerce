"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

export function Header() {
  const { token, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/80 backdrop-blur dark:border-white/14 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white rounded-md px-1"
        >
          NexaCommerce
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/products"
            className="rounded-md px-3 py-1.5 hover:bg-secondary dark:hover:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white"
          >
            Products
          </Link>
          <Link
            href="/cart"
            className="rounded-md px-3 py-1.5 hover:bg-secondary dark:hover:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white"
          >
            Cart
          </Link>
          {token ? (
            <>
              <Link
                href="/wishlist"
                className="rounded-md px-3 py-1.5 hover:bg-secondary dark:hover:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white"
              >
                Wishlist
              </Link>
              <Link
                href="/orders"
                className="rounded-md px-3 py-1.5 hover:bg-secondary dark:hover:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white"
              >
                Orders
              </Link>
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="rounded-md px-3 py-1.5 hover:bg-secondary dark:hover:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={logout}
                className="ml-2 rounded-md px-3 py-1.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="ml-2 rounded-md bg-primary px-4 py-1.5 font-medium text-primary-inverse hover:bg-primary-hover dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
