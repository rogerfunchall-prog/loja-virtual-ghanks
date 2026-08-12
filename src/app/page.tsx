import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import {
  getCategories,
  getFeaturedProducts,
  getTestimonials,
} from "@/lib/products";

// Revalidação da vitrine (ver CATALOG_REVALIDATE em lib/products).
// O Next exige literal estático aqui — não use constante importada.
export const revalidate = 300;

export default async function HomePage() {
  const [featured, categories, testimonials] = await Promise.all([
    getFeaturedProducts(8),
    getCategories(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero />
      <FeaturedProducts products={featured} />
      <TestimonialSection testimonials={testimonials} />
      <CategoryShowcase categories={categories} />
      <NewsletterSection />
    </>
  );
}
