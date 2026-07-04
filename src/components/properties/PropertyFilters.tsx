import Link from "next/link";
import { OPERATION_LABELS, PROPERTY_TYPE_LABELS } from "@/lib/utils";

const ROOM_OPTIONS = [
  { value: "1", label: "1 ambiente" },
  { value: "2", label: "2 ambientes" },
  { value: "3", label: "3 ambientes" },
  { value: "4", label: "4 ambientes" },
  { value: "5", label: "5 o más" },
];

const SORT_OPTIONS = [
  { value: "recent", label: "Más nuevas" },
  { value: "price_asc", label: "Menor precio" },
  { value: "price_desc", label: "Mayor precio" },
];

export function PropertyFilters({
  cities,
  current,
}: {
  cities: string[];
  current: Record<string, string | undefined>;
}) {
  const hasFilters = ["operation", "type", "city", "rooms", "minPrice", "maxPrice"].some(
    (key) => Boolean(current[key]),
  );

  return (
    <form
      action="/propiedades"
      method="GET"
      className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Operación">
          <select name="operation" defaultValue={current.operation ?? ""} className="field">
            <option value="">Todas</option>
            {Object.entries(OPERATION_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Tipo de propiedad">
          <select name="type" defaultValue={current.type ?? ""} className="field">
            <option value="">Todos</option>
            {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Ubicación">
          <select name="city" defaultValue={current.city ?? ""} className="field">
            <option value="">Todas</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Ambientes">
          <select name="rooms" defaultValue={current.rooms ?? ""} className="field">
            <option value="">Todos</option>
            {ROOM_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Precio mínimo">
          <input
            type="number"
            name="minPrice"
            min={0}
            defaultValue={current.minPrice ?? ""}
            placeholder="0"
            className="field"
          />
        </Field>

        <Field label="Precio máximo">
          <input
            type="number"
            name="maxPrice"
            min={0}
            defaultValue={current.maxPrice ?? ""}
            placeholder="Sin límite"
            className="field"
          />
        </Field>

        <Field label="Ordenar por">
          <select name="sort" defaultValue={current.sort ?? "recent"} className="field">
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="h-11 rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-dark"
        >
          Filtrar
        </button>
        {hasFilters ? (
          <Link
            href="/propiedades"
            className="text-sm text-muted-foreground underline-offset-4 hover:text-accent hover:underline"
          >
            Limpiar filtros
          </Link>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-xs font-medium text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
