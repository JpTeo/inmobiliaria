import { getFeaturedProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export async function FeaturedProperties() {
  const properties = await getFeaturedProperties(6);

  if (properties.length === 0) return null;

  return (
    <section className="py-24">
      <Container>
        <AnimatedSection className="flex flex-col items-center gap-3 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            Destacadas
          </span>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Propiedades seleccionadas para vos
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Una selección de las oportunidades más buscadas de nuestro
            catálogo, actualizada permanentemente.
          </p>
        </AnimatedSection>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, i) => (
            <AnimatedSection key={property.id} delay={i * 0.05}>
              <PropertyCard property={property} priority={i < 3} />
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <ButtonLink href="/propiedades" variant="outline" size="lg">
            Ver todas las propiedades
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
