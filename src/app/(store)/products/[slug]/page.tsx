import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, Container } from "@/components/shared";
import { routes } from "@/config";
import {
  findProductBySlug,
  getCategoryForProduct,
  getRelatedProducts,
  ProductDetailsExperience,
  RelatedProducts,
} from "@/features/product-details";
import { shopProducts } from "@/features/shop/data/shop-products";
import type { BreadcrumbItem } from "@/types";

interface ProductDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return shopProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(slug);

  if (!product) return { title: "المنتج غير موجود" };

  return {
    title: product.name,
    description:
      product.shortDescription ??
      product.description ??
      `تصفح ${product.name} في متجر نيو لمستلزمات الحيوانات الأليفة.`,
  };
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = findProductBySlug(slug);

  if (!product) notFound();

  const category = getCategoryForProduct(product);
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "الرئيسية", href: routes.store.home },
    { label: "المتجر", href: routes.store.shop },
    ...(category ? [{ label: category.name, href: category.href }] : []),
    { label: product.name },
  ];

  return (
    <>
      <div className="bg-white">
        <Container className="pt-6 sm:pt-8">
          <Breadcrumbs items={breadcrumbs} />
        </Container>
      </div>
      <ProductDetailsExperience product={product} />
      <RelatedProducts products={getRelatedProducts(product)} />
    </>
  );
}
