import { BedDouble, Bath, Ruler } from "lucide-react";
import type { Property } from "@/types/property";
import {
  formatPrice,
  OPERATION_LABELS,
  PROPERTY_STATUS_LABELS,
  PROPERTY_STATUS_STYLES,
  PROPERTY_TYPE_LABELS,
  cn,
} from "@/lib/utils";
import { WhatsAppLink } from "@/components/shared/WhatsAppButton";
import { LeadForm } from "@/components/shared/LeadForm";

export function PropertySidebar({
  property,
  whatsapp,
}: {
  property: Property;
  whatsapp: string | null;
}) {
  const message = `Hola! Te escribo por la propiedad "${property.title}". Quisiera más información.`;

  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-28">
      <div className="flex flex-col gap-4 rounded-2xl border border-border p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
            {OPERATION_LABELS[property.operation]} · {PROPERTY_TYPE_LABELS[property.type]}
          </span>
          {property.status !== "DISPONIBLE" ? (
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset",
                PROPERTY_STATUS_STYLES[property.status],
              )}
            >
              {PROPERTY_STATUS_LABELS[property.status]}
            </span>
          ) : null}
        </div>

        <p className="text-3xl font-semibold tracking-tight">
          {formatPrice(property.price, property.currency)}
        </p>

        <div className="flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          {property.totalArea ? (
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4" /> {property.totalArea} m²
            </span>
          ) : null}
          {property.bedrooms ? (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" /> {property.bedrooms}
            </span>
          ) : null}
          {property.bathrooms ? (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" /> {property.bathrooms}
            </span>
          ) : null}
        </div>

        {whatsapp ? (
          <WhatsAppLink
            phone={whatsapp}
            message={message}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Consultar por WhatsApp
          </WhatsAppLink>
        ) : null}
      </div>

      <LeadForm propertyId={property.id} title="Consultar por esta propiedad" />
    </div>
  );
}
