"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { keepPreviousData } from "@tanstack/react-query";
import { useDebounce } from "@/lib/use-debounce";
import {
  getProduct,
  listCategories,
  listProducts,
  getCart,
  addToCart,
  removeCartItem,
  clearCart,
  checkout,
  listOrders,
  cancelOrder,
  createProduct,
  updateProduct,
  deleteProduct,
  createCategory,
  updateCategory,
  deleteCategory,
  changePassword,
  addToWishlist,
  listWishlist,
  removeFromWishlist,
} from "@/lib/api";
import type { Product } from "@/types/product";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await listProducts({ pageSize: 100 });
      return res.items.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        description: p.description,
        price: Number(p.price),
        currency: p.currency as "INR",
        image: p.image,
        category: p.category.name,
        categoryId: p.categoryId,
        rating: Number(p.rating),
        reviewCount: p.reviewCount,
        variants: p.variants.map((v) => ({
          id: v.id,
          name: v.name,
          price: Number(v.price),
          stock: v.stock,
        })),
      })) as Product[];
    },
  });
}

export function useProductSearch(search: string, categoryId?: string) {
  const debouncedSearch = useDebounce(search, 300);
  const enabled = typeof window !== "undefined";
  return useQuery({
    queryKey: ["products", "search", debouncedSearch, categoryId],
    enabled,
    queryFn: async () => {
      const res = await listProducts({
        search: debouncedSearch || undefined,
        categoryId,
        pageSize: 100,
      });
      return res.items.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        description: p.description,
        price: Number(p.price),
        currency: p.currency as "INR",
        image: p.image,
        category: p.category.name,
        categoryId: p.categoryId,
        rating: Number(p.rating),
        reviewCount: p.reviewCount,
        variants: p.variants.map((v) => ({
          id: v.id,
          name: v.name,
          price: Number(v.price),
          stock: v.stock,
        })),
      })) as Product[];
    },
    placeholderData: keepPreviousData,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const { items } = await listProducts({ pageSize: 3 });
      return items.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        description: p.description,
        price: Number(p.price),
        currency: p.currency as "INR",
        image: p.image,
        category: p.category.name,
        rating: Number(p.rating),
        reviewCount: p.reviewCount,
        variants: p.variants.map((v) => ({
          id: v.id,
          name: v.name,
          price: Number(v.price),
          stock: v.stock,
        })),
      })) as Product[];
    },
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProduct(slug),
    enabled: !!slug,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const cats = await listCategories();
      return ["All", ...cats.map((c) => c.name)];
    },
  });
}

export function useCategoryMap() {
  return useQuery({
    queryKey: ["categories", "map"],
    queryFn: async () => {
      const cats = await listCategories();
      return cats.reduce<Record<string, string>>((acc, c) => {
        acc[c.name] = c.id;
        return acc;
      }, {});
    },
  });
}

export function useCart(enabled = true) {
  return useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled,
    retry: false,
  });
}

export function useOrders(enabled = true) {
  return useQuery({
    queryKey: ["orders"],
    queryFn: listOrders,
    enabled,
  });
}

export function useCancelOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useAddToCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addToCart,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useRemoveCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useClearCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useCheckout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: checkout,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useAdminProducts() {
  return useQuery({
    queryKey: ["admin", "products"],
    queryFn: async () => {
      const res = await listProducts({ pageSize: 100 });
      return res.items.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        description: p.description,
        price: Number(p.price),
        currency: p.currency as "INR",
        image: p.image,
        category: p.category.name,
        categoryId: p.categoryId,
        rating: Number(p.rating),
        reviewCount: p.reviewCount,
        variants: p.variants.map((v) => ({
          id: v.id,
          name: v.name,
          price: Number(v.price),
          stock: v.stock,
        })),
      })) as Product[];
    },
  });
}

export function useAdminCategories() {
  return useQuery({
    queryKey: ["admin", "categories"],
    queryFn: listCategories,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "products"] }),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: {
        name?: string;
        slug?: string;
        description?: string;
        price?: number;
        currency?: string;
        image?: string;
        categoryId?: string;
        rating?: number;
        isActive?: boolean;
      };
    }) => updateProduct(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "products"] }),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "products"] }),
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createCategory,
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "categories"] }),
  });
}

export function useUpdateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name?: string; slug?: string };
    }) => updateCategory(id, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "categories"] }),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "categories"] }),
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
  });
}

export function useWishlist(enabled = true) {
  return useQuery({
    queryKey: ["wishlist"],
    queryFn: listWishlist,
    enabled,
    retry: false,
  });
}

export function useAddToWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addToWishlist,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["wishlist"] }),
  });
}

export function useRemoveFromWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["wishlist"] }),
  });
}
