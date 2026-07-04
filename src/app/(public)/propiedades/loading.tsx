import { Container } from "@/components/ui/Container";

export default function LoadingProperties() {
  return (
    <main className="py-16">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <div className="h-4 w-24 animate-pulse rounded bg-surface" />
          <div className="h-10 w-96 max-w-full animate-pulse rounded bg-surface" />
          <div className="h-4 w-56 animate-pulse rounded bg-surface" />
        </div>

        <div className="h-40 animate-pulse rounded-2xl border border-border bg-surface" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-2xl border border-border"
            >
              <div className="aspect-[4/3] w-full animate-pulse bg-surface" />
              <div className="flex flex-col gap-3 p-5">
                <div className="h-5 w-24 animate-pulse rounded bg-surface" />
                <div className="h-4 w-40 animate-pulse rounded bg-surface" />
                <div className="h-4 w-28 animate-pulse rounded bg-surface" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
