export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type Product = {
  id: string;
  slug?: string;
  name: string;
  description: string;
  price: number;
  currency: "INR";
  image: string;
  category: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  variants: ProductVariant[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type OrderItem = {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  unitPrice: number;
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  variant: {
    id: string;
    name: string;
    price: number;
    stock: number;
  } | null;
};

export type Order = {
  id: string;
  userId: string;
  status: string;
  total: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
};

export type Address = {
  id: string;
  userId: string;
  label?: string | null;
  fullName: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateAddressInput = {
  label?: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  phone?: string;
  isDefault?: boolean;
};
