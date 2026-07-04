import type { Metadata } from "next";
import { listProperties, getDistinctCities } from "@/lib/properties";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { EmptyState } from "@/components/properties/EmptyState";
import { Pagination } from "@/components/properties/Pagination";
import { Container } from "@/components/ui/Container";
import type { PropertySort } from "@/lib/properties";

export const metadata: Metadata = {
  title: "Propiedades",
  description:
    "Explorá el catálogo completo de propiedades en venta y alquiler.",
};

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const rawParams = await searchParams;

  const filters = {
    operation: first(rawParams.operation),
    type: first(rawParams.type),
    city: first(rawParams.city),
    rooms: first(rawParams.rooms),
    minPrice: first(rawParams.minPrice),
    maxPrice: first(rawParams.maxPrice),
  };
  const sort = (first(rawParams.sort) as PropertySort) ?? "recent";
  const page = Number(first(rawParams.page) ?? "1") || 1;

  const [{ items, total, totalPages }, cities] = await Promise.all([
    listProperties(filters, { sort, page }),
    getDistinctCities(),
  ]);

  const currentForFilters = { ...filters, sort };
  const currentForPagination = { ...filters, sort } as Record<
    string,
    string | undefined
  >;

  return (
    <main className="py-16">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            Catálogo
          </span>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Propiedades en venta y alquiler
          </h1>
          <p className="text-muted-foreground">
            {total} {total === 1 ? "propiedad encontrada" : "propiedades encontradas"}
          </p>
        </div>

        <PropertyFilters cities={cities} current={currentForFilters} />

        {items.length === 0 ? (
          <EmptyState
            title="No encontramos propiedades con esos filtros"
            description="Probá ampliar el rango de precio o quitar alguno de los filtros aplicados."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((property, i) => (
              <PropertyCard key={property.id} property={property} priority={i < 3} />
            ))}
          </div>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          searchParams={currentForPagination}
        />
      </Container>
    </main>
  );
}
