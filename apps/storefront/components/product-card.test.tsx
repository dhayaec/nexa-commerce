import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "./product-card";
import type { Product } from "@/types/product";

const product: Product = {
  id: "p1",
  slug: "test-product",
  name: "Test Product",
  description: "A test product",
  price: 999,
  currency: "INR",
  image: "/image.png",
  category: "Electronics",
  categoryId: "cat-electronics",
  rating: 4.5,
  reviewCount: 10,
  variants: [{ id: "v1", name: "Default", price: 999, stock: 5 }],
};

const mutate = vi.fn();
vi.mock("@/lib/queries", () => ({
  useAddToCart: () => ({ mutate, isPending: false }),
  useAddToWishlist: () => ({ mutate: vi.fn(), isPending: false }),
  useRemoveFromWishlist: () => ({ mutate: vi.fn(), isPending: false }),
  useWishlist: () => ({ data: [], isLoading: false, isError: false }),
}));
vi.mock("@/contexts/auth-context", () => ({
  useAuth: () => ({
    token: null,
    user: null,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  }),
}));

beforeEach(() => mutate.mockReset());

describe("ProductCard", () => {
  it("renders product name, price and add-to-cart button", () => {
    render(<ProductCard product={product} />);
    expect(
      screen.getByRole("heading", { name: /Test Product/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/₹999/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Add to cart/i).length).toBeGreaterThan(0);
  });

  it("calls addToCart mutate with product and variant id", () => {
    render(<ProductCard product={product} />);
    fireEvent.click(screen.getAllByText(/Add to cart/i)[0]);
    expect(mutate).toHaveBeenCalledWith({
      productId: "p1",
      variantId: "v1",
      quantity: 1,
    });
  });
});
