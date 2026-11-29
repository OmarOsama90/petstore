import type { CategoryArtworkKind } from "./categories";

export type ProductArtworkKind =
  | "cat-food"
  | "dog-food"
  | "toy"
  | "collar"
  | "shampoo"
  | "bed";

export interface ProductVariant {
  id: string;
  label: string;
  price?: number;
  compareAtPrice?: number;
  imageSrc?: string;
  artwork?: ProductArtworkKind;
  sku?: string;
  stock?: number;
  inStock?: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface MockProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  currency: "SAR";
  badge?: string;
  categoryId: CategoryArtworkKind;
  artwork: ProductArtworkKind;
  imageSrc?: string;
  images?: readonly string[];
  brand?: string;
  sku?: string;
  shortDescription?: string;
  description?: string;
  features?: readonly string[];
  ingredients?: string;
  specifications?: readonly ProductSpecification[];
  usageInstructions?: string;
  petType?: string;
  ageSuitability?: string;
  stock?: number;
  inStock?: boolean;
  variants?: readonly ProductVariant[];
}

export const featuredProducts: MockProduct[] = [
  {
    id: "demo-1",
    name: "طعام القطط الجاف — دجاج",
    slug: "dry-cat-food-chicken",
    price: 89,
    compareAtPrice: 110,
    currency: "SAR",
    badge: "مختار",
    categoryId: "cat-food",
    artwork: "cat-food",
  },
  {
    id: "demo-2",
    name: "طعام الكلاب الرطب — لحم",
    slug: "wet-dog-food-beef",
    price: 45,
    currency: "SAR",
    categoryId: "dog-food",
    artwork: "dog-food",
  },
  {
    id: "demo-3",
    name: "كرة لعب تفاعلية",
    slug: "interactive-ball-toy",
    price: 35,
    compareAtPrice: 50,
    currency: "SAR",
    badge: "جديد",
    categoryId: "toys",
    artwork: "toy",
  },
  {
    id: "demo-4",
    name: "طوق مريح للحيوانات الأليفة",
    slug: "comfortable-pet-collar",
    price: 120,
    currency: "SAR",
    categoryId: "accessories",
    artwork: "collar",
  },
  {
    id: "demo-5",
    name: "شامبو للعناية بالقطط",
    slug: "cat-grooming-shampoo",
    price: 55,
    compareAtPrice: 70,
    currency: "SAR",
    categoryId: "grooming",
    artwork: "shampoo",
  },
  {
    id: "demo-6",
    name: "سرير مريح للكلاب",
    slug: "comfortable-dog-bed",
    price: 199,
    currency: "SAR",
    badge: "مختار",
    categoryId: "accessories",
    artwork: "bed",
  },
];
