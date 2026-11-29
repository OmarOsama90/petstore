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
    name: "Harrison's Nuggies",
    slug: "harrisons-nuggies",
    price: 89,
    compareAtPrice: 110,
    currency: "SAR",
    badge: "مختار",
    categoryId: "birds",
    artwork: "cat-food",
    imageSrc: "/images/products/products/Nuggies-Bag-New--300x300.png",
    brand: "Harrison's Bird Foods",
    petType: "طيور",
    shortDescription: "Nuggies — حلوى عضوية للطيور، أول مكافأة عضوية معتمدة قائمة على البذور لدعم الانتقال الغذائي.",
    description:
      "Nuggies حلوى عضوية للطيور، وهي أول مكافأة عضوية معتمدة قائمة على البذور لدعم الانتقال الغذائي. مصممة بإشراف أطباء بيطريين وخبراء تغذية للطيور، وتناسب الطيور التي تحب المتعة والتسلية.",
  },
  {
    id: "demo-2",
    name: "Harrison's Recovery Formula",
    slug: "harrisons-recovery-formula",
    price: 45,
    currency: "SAR",
    categoryId: "birds",
    artwork: "dog-food",
    imageSrc: "/images/products/products/Recovery-Bags-300x300.jpg",
    brand: "Harrison's Bird Foods",
    petType: "طيور",
    shortDescription: "غذاء متكامل وسهل الامتصاص لدعم الطيور المريضة أو المصابة أو في فترة التعافي.",
    description:
      "Recovery Formula غذاء داعم متكامل وسهل الامتصاص للطيور المريضة أو المصابة أو في فترة التعافي، ويناسب أيضاً التغذية اليدوية للفراخ. عضوي معتمد.",
  },
  {
    id: "demo-3",
    name: "Harrison's Spicy Lifetime Coarse",
    slug: "harrisons-spicy-lifetime-coarse",
    price: 35,
    compareAtPrice: 50,
    currency: "SAR",
    badge: "جديد",
    categoryId: "birds",
    artwork: "toy",
    imageSrc: "/images/products/products/SPICY-PLC-switch-graphic-300x300.png",
    brand: "Harrison's Bird Foods",
    petType: "طيور متوسطة إلى كبيرة",
    shortDescription: "غذاء صيانة عضوي معتمد بنكهة حارة، للطيور المتوسطة والكبيرة.",
    description:
      "Spicy Lifetime Coarse غذاء صيانة عضوي معتمد بنكهة حارة للطيور المتوسطة والكبيرة، وهو مثالي بعد غذاء High Potency. (كان يُعرف سابقاً باسم Pepper Lifetime Coarse، وهو نفس المنتج بالاسم الجديد.)",
  },
  {
    id: "demo-4",
    name: "Harrison's Adult Lifetime Fine",
    slug: "harrisons-adult-lifetime-fine",
    price: 120,
    currency: "SAR",
    categoryId: "birds",
    artwork: "collar",
    imageSrc: "/images/products/products/ALF1-300x300.png",
    brand: "Harrison's Bird Foods",
    petType: "طيور صغيرة إلى متوسطة",
    shortDescription: "غذاء صيانة عضوي معتمد للطيور الصغيرة والمتوسطة، مناسب بعد High Potency.",
    description:
      "Adult Lifetime Fine غذاء صيانة عضوي معتمد للطيور الصغيرة والمتوسطة، وهو مثالي بعد غذاء High Potency للكوكتيل والبادجي وما يشابههما من الطيور.",
  },
  {
    id: "demo-5",
    name: "Harrison's Adult Lifetime Coarse",
    slug: "harrisons-adult-lifetime-coarse",
    price: 55,
    compareAtPrice: 70,
    currency: "SAR",
    categoryId: "birds",
    artwork: "shampoo",
    imageSrc: "/images/products/products/ALC1-300x300.png",
    brand: "Harrison's Bird Foods",
    petType: "ببغاوات متوسطة إلى كبيرة",
    shortDescription: "غذاء صيانة عضوي معتمد للببغاوات المتوسطة والكبيرة، مناسب بعد High Potency.",
    description:
      "Adult Lifetime Coarse غذاء صيانة عضوي معتمد للببغاوات المتوسطة والكبيرة، وهو مثالي بعد غذاء High Potency.",
  },
  {
    id: "demo-6",
    name: "Harrison's Power Treats",
    slug: "harrisons-power-treats",
    price: 199,
    currency: "SAR",
    badge: "مختار",
    categoryId: "birds",
    artwork: "bed",
    imageSrc: "/images/products/products/CPT1-300x300.png",
    brand: "Harrison's Bird Foods",
    petType: "جميع الطيور",
    shortDescription: "مكافأة عضوية معتمدة لجميع الطيور، رائعة لتحويل النظام الغذائي والفطام والتعافي والتكاثر والطيران.",
    description:
      "Power Treats مكافأة عضوية معتمدة لجميع الطيور، رائعة لتحويل النظام الغذائي والفطام والتعافي والتكاثر والطيران.",
  },
];
