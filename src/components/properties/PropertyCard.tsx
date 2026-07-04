import Image from "next/image";
import Link from "next/link";
import { BedDouble, Bath, Car, Ruler } from "lucide-react";
import type { Property, PropertyImage } from "@prisma/client";
import {
  cn,
  formatPrice,
  OPERATION_LABELS,
  PROPERTY_STATUS_LABELS,
  PROPERTY_STATUS_STYLES,
  PROPERTY_TYPE_LABELS,
} from "@/lib/utils";

type PropertyCardData = Property & { images: PropertyImage[] };

export function PropertyCard({
  property,
  priority = false,
}: {
  property: PropertyCardData;
  priority?: boolean;
}) {
  const image = property.images[0];

  return (
    <Link
      href={`/propiedades/${property.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        {image ? (
          <Image
            src={image.url}
            alt={property.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-background/95 px-3 py-1 text-xs font-medium text-foreground shadow-sm">
            {OPERATION_LABELS[property.operation]}
          </span>
          {property.status !== "DISPONIBLE" ? (
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset shadow-sm",
                PROPERTY_STATUS_STYLES[property.status],
              )}
            >
              {PROPERTY_STATUS_LABELS[property.status]}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-lg font-semibold text-foreground">
            {formatPrice(property.price, property.currency)}
          </p>
          <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {PROPERTY_TYPE_LABELS[property.type]}
          </span>
        </div>

        <h3 className="line-clamp-1 font-medium text-foreground group-hover:text-accent">
          {property.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {property.neighborhood}, {property.city}
        </p>

        <div className="mt-auto flex items-center gap-4 border-t border-border pt-3 text-sm text-muted-foreground">
          {property.totalArea ? (
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4" />
              {property.totalArea} m²
            </span>
          ) : null}
          {property.bedrooms ? (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" />
              {property.bedrooms}
            </span>
          ) : null}
          {property.bathrooms ? (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" />
              {property.bathrooms}
            </span>
          ) : null}
          {property.parking ? (
            <span className="flex items-center gap-1.5">
              <Car className="h-4 w-4" />
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
