import { Home, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function NotFoundContent() {
  return (
    <main className="flex flex-1 items-center py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="text-8xl font-semibold tracking-tight text-accent">
          404
        </span>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          No encontramos esta página
        </h1>
        <p className="max-w-md text-muted-foreground">
          El contenido que buscás pudo haber sido movido o ya no está
          disponible. Probá volver al inicio o explorar nuestro catálogo.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href="/">
            <Home className="h-4 w-4" />
            Volver al inicio
          </ButtonLink>
          <ButtonLink href="/propiedades" variant="outline">
            <Search className="h-4 w-4" />
            Ver propiedades
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
