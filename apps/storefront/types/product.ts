export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: "INR";
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  variants: ProductVariant[];
};