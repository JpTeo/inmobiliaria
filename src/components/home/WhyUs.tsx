import { ShieldCheck, Users, TrendingUp, Clock } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/ui/Container";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Operaciones seguras",
    description:
      "Acompañamos cada operación con respaldo legal y transparencia en todas las etapas.",
  },
  {
    icon: Users,
    title: "Equipo especializado",
    description:
      "Asesores con experiencia en el mercado local para encontrar la mejor opción para vos.",
  },
  {
    icon: TrendingUp,
    title: "Tasación real de mercado",
    description:
      "Análisis de precios actualizado para que compres, vendas o alquiles al valor justo.",
  },
  {
    icon: Clock,
    title: "Respuesta rápida",
    description:
      "Contestamos tus consultas en el día y coordinamos visitas en tiempos flexibles.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-surface py-24">
      <Container>
        <AnimatedSection className="flex flex-col items-center gap-3 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            Por qué elegirnos
          </span>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Un proceso simple, de principio a fin
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => (
            <AnimatedSection
              key={reason.title}
              delay={i * 0.08}
              className="flex flex-col items-center gap-4 rounded-2xl bg-background p-8 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="font-medium">{reason.title}</h3>
              <p className="text-sm text-muted-foreground">
                {reason.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
