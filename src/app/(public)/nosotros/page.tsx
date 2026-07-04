import type { Metadata } from "next";
import { HeartHandshake, Sparkles, ShieldCheck, Compass } from "lucide-react";
import { getSiteConfig } from "@/lib/site-config";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conocé la historia y los valores de nuestro equipo.",
};

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Cercanía",
    description:
      "Escuchamos primero. Cada búsqueda es distinta y la acompañamos de manera personalizada.",
  },
  {
    icon: ShieldCheck,
    title: "Transparencia",
    description:
      "Información clara sobre precios, estados y condiciones en cada etapa de la operación.",
  },
  {
    icon: Sparkles,
    title: "Compromiso",
    description:
      "Trabajamos hasta encontrar la solución que mejor se adapte a tus tiempos y objetivos.",
  },
  {
    icon: Compass,
    title: "Conocimiento local",
    description:
      "Experiencia real del mercado en cada zona donde operamos, actualizada constantemente.",
  },
];

export default async function AboutPage() {
  const [config, propertyCount] = await Promise.all([
    getSiteConfig(),
    prisma.property.count({ where: { published: true } }),
  ]);

  const stats = [
    { label: "Años de trayectoria", value: "15+" },
    { label: "Propiedades publicadas", value: `${propertyCount}+` },
    { label: "Familias asesoradas", value: "300+" },
    { label: "Satisfacción de clientes", value: "98%" },
  ];

  return (
    <main className="py-16">
      <Container className="flex flex-col gap-20">
        <AnimatedSection className="flex flex-col items-center gap-5 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            Nosotros
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {config.aboutTitle ?? "Quiénes somos"}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {config.aboutText}
          </p>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-2 gap-6 rounded-2xl bg-surface p-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
              <span className="text-3xl font-semibold text-accent">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </AnimatedSection>

        <div className="flex flex-col gap-10">
          <AnimatedSection className="flex flex-col items-center gap-3 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">
              Nuestros valores
            </span>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Lo que guía cada operación
            </h2>
          </AnimatedSection>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <AnimatedSection
                key={value.title}
                delay={i * 0.08}
                className="flex flex-col items-center gap-4 rounded-2xl border border-border p-8 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="font-medium">{value.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>

        <AnimatedSection className="flex flex-col items-center gap-5 rounded-2xl bg-accent px-8 py-16 text-center text-accent-foreground">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ¿Buscás tu próxima propiedad?
          </h2>
          <p className="max-w-lg text-accent-foreground/90">
            Escribinos y te ayudamos a encontrar la opción ideal según lo que
            estás buscando.
          </p>
          <ButtonLink href="/contacto" variant="secondary" size="lg">
            Contactanos
          </ButtonLink>
        </AnimatedSection>
      </Container>
    </main>
  );
}
