import { Quote } from "lucide-react";
import { testimonials as allTestimonials } from "@/data/testimonials";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/ui/Container";

export function Testimonials() {
  const testimonials = [...allTestimonials].sort((a, b) => a.order - b.order);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-24">
      <Container>
        <AnimatedSection className="flex flex-col items-center gap-3 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            Testimonios
          </span>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            La confianza de quienes ya trabajaron con nosotros
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, i) => (
            <AnimatedSection
              key={testimonial.id}
              delay={i * 0.08}
              className="flex flex-col gap-4 rounded-2xl border border-border p-6"
            >
              <Quote className="h-6 w-6 text-accent" />
              <p className="flex-1 text-sm text-foreground/90">
                “{testimonial.content}”
              </p>
              <div>
                <p className="text-sm font-medium">{testimonial.name}</p>
                {testimonial.role ? (
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                ) : null}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
