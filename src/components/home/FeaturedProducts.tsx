import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Product } from "@/lib/types";

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          align="left"
          eyebrow="Seleção da semana"
          title="Peças em destaque"
          description="As modelagens mais procuradas pelas nossas clientes, prontas para enviar."
          action={
            <ButtonLink href="/produtos" variant="outline">
              Ver todas as peças
            </ButtonLink>
          }
        />
        <div className="mt-10">
          <ProductGrid products={products} priorityCount={2} />
        </div>
      </Container>
    </section>
  );
}
