"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

export function Header() {
  const { token, logout } = useAuth();

  return (
    <header className="border-b border-black/8 dark:border-white/14">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          NexaCommerce
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/products" className="hover:underline">
            Products
          </Link>
          <Link href="/cart" className="hover:underline">
            Cart
          </Link>
          {token ? (
            <>
              <Link href="/orders" className="hover:underline">
                Orders
              </Link>
              <button
                onClick={logout}
                className="text-sm text-red-600 underline underline-offset-4 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="hover:underline">
                Sign in
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
