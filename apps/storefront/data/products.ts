import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "laptop-1",
    name: "ProBook X14",
    description: "14-inch laptop for programming and AI workloads.",
    price: 74999,
    currency: "INR",
    image: "/next.svg",
    category: "Laptops",
    categoryId: "cat-laptops",
    rating: 4.5,
    reviewCount: 128,
    variants: [
      { id: "8gb", name: "8 GB RAM / 512 GB SSD", price: 74999, stock: 12 },
      { id: "16gb", name: "16 GB RAM / 512 GB SSD", price: 82999, stock: 5 },
    ],
  },
  {
    id: "laptop-2",
    name: "GameForge 15",
    description: "15.6-inch gaming laptop with discrete GPU.",
    price: 79999,
    currency: "INR",
    image: "/next.svg",
    category: "Laptops",
    categoryId: "cat-laptops",
    rating: 4.3,
    reviewCount: 94,
    variants: [
      { id: "std", name: "16 GB RAM / 1 TB SSD", price: 79999, stock: 8 },
    ],
  },
  {
    id: "keyboard-1",
    name: "MechType Pro",
    description: "Mechanical keyboard with hot-swap switches.",
    price: 4999,
    currency: "INR",
    image: "/next.svg",
    category: "Accessories",
    categoryId: "cat-accessories",
    rating: 4.7,
    reviewCount: 312,
    variants: [{ id: "std", name: "Standard", price: 4999, stock: 40 }],
  },
  {
    id: "mouse-1",
    name: "SwiftClick Wireless",
    description: "Ergonomic wireless mouse.",
    price: 1999,
    currency: "INR",
    image: "/next.svg",
    category: "Accessories",
    categoryId: "cat-accessories",
    rating: 4.4,
    reviewCount: 205,
    variants: [{ id: "std", name: "Standard", price: 1999, stock: 60 }],
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}
