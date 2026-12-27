import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-black/[.08] dark:border-white/[.14]">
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
        </nav>
      </div>
    </header>
  );
}