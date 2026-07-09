import { Ruler, BedDouble, Bath, Car, Calendar, LayoutGrid } from "lucide-react";
import type { Property } from "@/types/property";

export function PropertyFeatures({ property }: { property: Property }) {
  const items = [
    property.totalArea ? { icon: Ruler, label: "Superficie total", value: `${property.totalArea} m²` } : null,
    property.coveredArea ? { icon: Ruler, label: "Superficie cubierta", value: `${property.coveredArea} m²` } : null,
    property.rooms ? { icon: LayoutGrid, label: "Ambientes", value: property.rooms } : null,
    property.bedrooms ? { icon: BedDouble, label: "Dormitorios", value: property.bedrooms } : null,
    property.bathrooms ? { icon: Bath, label: "Baños", value: property.bathrooms } : null,
    { icon: Car, label: "Cochera", value: property.parking ? "Sí" : "No" },
    property.age !== null && property.age !== undefined
      ? { icon: Calendar, label: "Antigüedad", value: property.age === 0 ? "A estrenar" : `${property.age} años` }
      : null,
  ].filter(Boolean) as { icon: typeof Ruler; label: string; value: string | number }[];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 text-center"
        >
          <item.icon className="h-5 w-5 text-accent" />
          <span className="text-sm font-medium">{item.value}</span>
          <span className="text-xs text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
