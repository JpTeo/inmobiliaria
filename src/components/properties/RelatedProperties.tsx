import { getRelatedProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";

export async function RelatedProperties({
  propertyId,
  city,
}: {
  propertyId: string;
  city: string;
}) {
  const related = await getRelatedProperties(propertyId, city);

  if (related.length === 0) return null;

  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold tracking-tight">
        Otras propiedades en {city}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
