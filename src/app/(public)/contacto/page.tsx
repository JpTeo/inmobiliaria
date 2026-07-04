import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { getSiteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/shared/LeadForm";
import { PropertyMap } from "@/components/properties/PropertyMap";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contactate con nuestro equipo para recibir asesoramiento.",
};

export default async function ContactPage() {
  const config = await getSiteConfig();

  return (
    <main className="py-16">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            Contacto
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Hablemos de tu próxima propiedad
          </h1>
          <p className="max-w-xl text-muted-foreground">
            Completá el formulario o escribinos directamente, te respondemos
            a la brevedad.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex flex-col gap-4 rounded-2xl border border-border p-6">
              {config.address ? (
                <ContactItem icon={MapPin} label="Oficina">
                  {config.address}
                  {config.city ? `, ${config.city}` : ""}
                </ContactItem>
              ) : null}
              {config.phone ? (
                <ContactItem icon={Phone} label="Teléfono">
                  <a href={`tel:${config.phone}`} className="hover:text-accent">
                    {config.phone}
                  </a>
                </ContactItem>
              ) : null}
              {config.email ? (
                <ContactItem icon={Mail} label="Email">
                  <a
                    href={`mailto:${config.email}`}
                    className="hover:text-accent"
                  >
                    {config.email}
                  </a>
                </ContactItem>
              ) : null}
              <ContactItem icon={Clock} label="Horario de atención">
                Lunes a viernes de 9 a 18 hs
              </ContactItem>
            </div>

            {config.officeLat && config.officeLng ? (
              <PropertyMap
                lat={config.officeLat}
                lng={config.officeLng}
                address={`${config.address ?? ""}, ${config.city ?? ""}`}
              />
            ) : null}
          </div>

          <div className="lg:col-span-3">
            <LeadForm title="Envianos tu consulta" />
          </div>
        </div>
      </Container>
    </main>
  );
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex flex-col text-sm">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-foreground">{children}</span>
      </div>
    </div>
  );
}
