import Image from "next/image";
import { Search } from "lucide-react";
import { getDistinctCities, getHeroImage } from "@/lib/properties";
import { OPERATION_LABELS, PROPERTY_TYPE_LABELS } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const PRICE_OPTIONS = [
  { value: "50000", label: "Hasta US$ 50.000" },
  { value: "100000", label: "Hasta US$ 100.000" },
  { value: "200000", label: "Hasta US$ 200.000" },
  { value: "300000", label: "Hasta US$ 300.000" },
  { value: "500000", label: "Hasta US$ 500.000" },
];

export async function Hero({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const [cities, heroImage] = await Promise.all([
    getDistinctCities(),
    getHeroImage(),
  ]);

  return (
    <section className="relative overflow-hidden bg-foreground">
      {heroImage ? (
        <>
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/20" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--accent)_0%,_transparent_45%)] bg-surface opacity-[0.08]" />
      )}

      <Container className="relative flex flex-col items-center gap-8 py-24 text-center sm:py-32">
        <div className="animate-fade-in-up flex flex-col items-center gap-5">
          <span className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-sm">
            Venta y alquiler de propiedades
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
            {title}
          </h1>
          <p className="max-w-xl text-lg text-white/85">{subtitle}</p>
        </div>

        <form
          action="/propiedades"
          method="GET"
          className="animate-fade-in-up flex w-full max-w-4xl flex-col gap-3 rounded-2xl border border-border bg-background p-3 shadow-lg shadow-black/20 sm:flex-row sm:items-center sm:rounded-full sm:p-2"
        >
          <SelectField
            name="operation"
            defaultLabel="Operación"
            options={Object.entries(OPERATION_LABELS)}
          />
          <Divider />
          <SelectField
            name="type"
            defaultLabel="Tipo de propiedad"
            options={Object.entries(PROPERTY_TYPE_LABELS)}
          />
          <Divider />
          <SelectField
            name="city"
            defaultLabel="Ubicación"
            options={cities.map((c) => [c, c])}
          />
          <Divider />
          <SelectField
            name="maxPrice"
            defaultLabel="Precio máximo"
            options={PRICE_OPTIONS.map((o) => [o.value, o.label])}
          />

          <button
            type="submit"
            className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-dark"
          >
            <Search className="h-4 w-4" />
            Buscar
          </button>
        </form>
      </Container>
    </section>
  );
}

function Divider() {
  return <div className="hidden h-8 w-px bg-border sm:block" />;
}

function SelectField({
  name,
  defaultLabel,
  options,
}: {
  name: string;
  defaultLabel: string;
  options: [string, string][];
}) {
  return (
    <select
      name={name}
      defaultValue=""
      className="h-12 w-full flex-1 rounded-full bg-transparent px-4 text-sm text-foreground outline-none sm:w-auto"
    >
      <option value="">{defaultLabel}</option>
      {options.map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
