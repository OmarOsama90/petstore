import {
  BestSellersSection,
  CategorySection,
  HeroSection,
  HomeAnimations,
  NewsletterSection,
  PromotionalBanner,
  WhyChooseUs,
} from "@/features/home";

export default function HomePage() {
  return (
    <HomeAnimations>
      <HeroSection imageSrc="/images/hero.jpg" />
      <CategorySection />
      <BestSellersSection />
      <PromotionalBanner />
      <WhyChooseUs />
      <NewsletterSection />
    </HomeAnimations>
  );
}
