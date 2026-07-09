import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getPropertyBySlug } from "@/lib/properties";
import { getSiteConfig } from "@/lib/site-config";
import { properties } from "@/data/properties";
import {
  formatPrice,
  OPERATION_LABELS,
  PROPERTY_TYPE_LABELS,
} from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { PropertyFeatures } from "@/components/properties/PropertyFeatures";
import { PropertyMap } from "@/components/properties/PropertyMap";
import { PropertySidebar } from "@/components/properties/PropertySidebar";
import { RelatedProperties } from "@/components/properties/RelatedProperties";

type Params = { slug: string };

export function generateStaticParams() {
  return properties
    .filter((property) => property.published)
    .map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) return { title: "Propiedad no encontrada" };

  const description = property.description.slice(0, 155);
  const image = property.images[0]?.url;

  return {
    title: `${property.title} — ${formatPrice(property.price, property.currency)}`,
    description,
    openGraph: {
      title: property.title,
      description,
      images: image ? [{ url: image, width: 1200, height: 800 }] : undefined,
      type: "website",
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [property, config] = await Promise.all([
    getPropertyBySlug(slug),
    getSiteConfig(),
  ]);

  if (!property) notFound();

  return (
    <main className="py-10">
      <Container className="flex flex-col gap-10">
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-accent">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/propiedades" className="hover:text-accent">
            Propiedades
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="line-clamp-1 text-foreground">{property.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <PropertyGallery images={property.images} title={property.title} />

            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium uppercase tracking-widest text-accent">
                {OPERATION_LABELS[property.operation]} ·{" "}
                {PROPERTY_TYPE_LABELS[property.type]}
              </span>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {property.title}
              </h1>
              <p className="text-muted-foreground">
                {property.address}, {property.neighborhood}, {property.city}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-medium">Descripción</h2>
              <p className="whitespace-pre-line leading-relaxed text-foreground/90">
                {property.description}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-medium">Características</h2>
              <PropertyFeatures property={property} />
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-medium">Ubicación</h2>
              <PropertyMap
                lat={property.lat}
                lng={property.lng}
                address={`${property.address}, ${property.neighborhood}, ${property.city}`}
              />
            </div>
          </div>

          <PropertySidebar property={property} whatsapp={config.whatsapp} />
        </div>

        <RelatedProperties propertyId={property.id} city={property.city} />
      </Container>
    </main>
  );
}
