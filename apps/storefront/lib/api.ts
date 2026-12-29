import type {
  Address,
  Category,
  CreateAddressInput,
  Order,
  Product,
} from "@/types/product";
export type { Order };

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type ApiProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string; // Prisma Decimal comes back as a string
  currency: string;
  image: string;
  categoryId: string;
  rating: string;
  reviewCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  category: { id: string; name: string; slug: string };
  variants: Array<{
    id: string;
    name: string;
    price: string;
    stock: number;
    productId: string;
  }>;
};

type ProductsResponse = {
  items: ApiProduct[];
  total: number;
  page: number;
  pageSize: number;
};

export type AuthResponse = {
  user: {
    id: string;
    email: string;
    name: string | null;
    role: string;
  };
  token: string;
};

function toProduct(p: ApiProduct): Product {
  return {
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
  };
}

async function request<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
}

/** Products */
export async function listProducts(params?: {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: string;
  page?: number;
  pageSize?: number;
}): Promise<ProductsResponse> {
  const qs = new URLSearchParams();
  if (params?.search) qs.set("search", params.search);
  if (params?.categoryId) qs.set("categoryId", params.categoryId);
  if (params?.minPrice !== undefined)
    qs.set("minPrice", String(params.minPrice));
  if (params?.maxPrice !== undefined)
    qs.set("maxPrice", String(params.maxPrice));
  if (params?.sortBy) qs.set("sortBy", params.sortBy);
  if (params?.sortOrder) qs.set("sortOrder", params.sortOrder);
  if (params?.page) qs.set("page", String(params.page));
  if (params?.pageSize) qs.set("pageSize", String(params.pageSize));

  return request<ProductsResponse>(`${API_BASE}/products?${qs.toString()}`);
}

export async function getProduct(slug: string): Promise<Product> {
  const p = await request<ApiProduct>(`${API_BASE}/products/slug/${slug}`);
  return toProduct(p);
}

/** Categories */
export async function listCategories(): Promise<Category[]> {
  return request<Category[]>(`${API_BASE}/categories`);
}

/** Auth */
export async function register(data: {
  email: string;
  password: string;
  name?: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>(`${API_BASE}/auth/register`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function login(data: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>(`${API_BASE}/auth/login`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("nexacommerce_token");
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("nexacommerce_token", token);
}

export function removeToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("nexacommerce_token");
}

async function authedRequest<T>(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<T> {
  const token = getToken();
  return request<T>(input, {
    ...init,
    headers: {
      ...(init.headers ?? {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

/** Cart */
export type CartItem = {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: string;
    image: string;
  };
  variant: {
    id: string;
    name: string;
    price: string;
    stock: number;
  } | null;
};

export type Cart = {
  id: string;
  userId: string;
  items: CartItem[];
  updatedAt: string;
};

export async function getCart(): Promise<Cart> {
  return authedRequest<Cart>(`${API_BASE}/cart`, { method: "POST" });
}

export type AddToCartInput = {
  productId: string;
  variantId?: string;
  quantity?: number;
};

export async function addToCart(data: AddToCartInput): Promise<CartItem> {
  return authedRequest<CartItem>(`${API_BASE}/cart/items`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function removeCartItem(itemId: string): Promise<void> {
  await authedRequest<void>(`${API_BASE}/cart/items/${itemId}`, {
    method: "DELETE",
  });
}

export async function clearCart(): Promise<void> {
  await authedRequest<void>(`${API_BASE}/cart`, { method: "DELETE" });
}

/** Admin: Products */
export async function createProduct(data: {
  name: string;
  slug?: string;
  description: string;
  price: number;
  currency?: string;
  image: string;
  categoryId: string;
  rating?: number;
  isActive?: boolean;
}) {
  return authedRequest(`${API_BASE}/products`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateProduct(
  id: string,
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
  },
) {
  return authedRequest(`${API_BASE}/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteProduct(id: string) {
  return authedRequest(`${API_BASE}/products/${id}`, {
    method: "DELETE",
  });
}

/** Admin: Categories */
export async function createCategory(data: { name: string; slug?: string }) {
  return authedRequest(`${API_BASE}/categories`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateCategory(
  id: string,
  data: {
    name?: string;
    slug?: string;
  },
) {
  return authedRequest(`${API_BASE}/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id: string) {
  return authedRequest(`${API_BASE}/categories/${id}`, {
    method: "DELETE",
  });
}

/** Auth: Change password */
export async function changePassword(data: {
  currentPassword: string;
  newPassword: string;
}) {
  return authedRequest(`${API_BASE}/users/change-password`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

/** Wishlist */
export type WishlistItem = {
  id: string;
  productId: string;
  createdAt: string;
  product: {
    id: string;
    name: string;
    slug: string;
    price: string;
    currency: string;
    image: string;
    categoryId: string;
    category: { id: string; name: string; slug: string };
    variants: Array<{
      id: string;
      name: string;
      price: string;
      stock: number;
      productId: string;
    }>;
    isActive: boolean;
  };
};

export async function addToWishlist(productId: string) {
  return authedRequest<{ message?: string }>(`${API_BASE}/wishlist`, {
    method: "POST",
    body: JSON.stringify({ productId }),
  });
}

export async function listWishlist(): Promise<WishlistItem[]> {
  return authedRequest<WishlistItem[]>(`${API_BASE}/wishlist`);
}

export async function removeFromWishlist(productId: string) {
  return authedRequest<void>(`${API_BASE}/wishlist/${productId}`, {
    method: "DELETE",
  });
}

/** Orders */
export async function checkout(): Promise<Order> {
  return authedRequest<Order>(`${API_BASE}/orders/checkout`, {
    method: "POST",
  });
}

export async function listOrders(): Promise<Order[]> {
  return authedRequest<Order[]>(`${API_BASE}/orders`);
}

export async function getOrder(id: string): Promise<Order> {
  return authedRequest<Order>(`${API_BASE}/orders/${id}`);
}

export async function cancelOrder(id: string): Promise<Order> {
  return authedRequest<Order>(`${API_BASE}/orders/${id}/cancel`, {
    method: "PATCH",
  });
}

export async function listAddresses(): Promise<Address[]> {
  return authedRequest<Address[]>(`${API_BASE}/addresses`);
}

export async function createAddress(
  data: CreateAddressInput,
): Promise<Address> {
  return authedRequest<Address>(`${API_BASE}/addresses`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAddress(
  id: string,
  data: Partial<CreateAddressInput>,
): Promise<Address> {
  return authedRequest<Address>(`${API_BASE}/addresses/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteAddress(id: string): Promise<void> {
  await authedRequest<void>(`${API_BASE}/addresses/${id}`, {
    method: "DELETE",
  });
}

export async function forgotPassword(
  email: string,
): Promise<{ message: string; token?: string }> {
  return request<{ message: string; token?: string }>(
    `${API_BASE}/auth/forgot-password`,
    {
      method: "POST",
      body: JSON.stringify({ email }),
    },
  );
}

export async function resetPassword(
  token: string,
  newPassword: string,
): Promise<{ message: string }> {
  return request<{ message: string }>(`${API_BASE}/auth/reset-password`, {
    method: "POST",
    body: JSON.stringify({ token, newPassword }),
  });
}
