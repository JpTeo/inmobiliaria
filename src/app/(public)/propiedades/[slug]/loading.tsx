import { Container } from "@/components/ui/Container";

export default function LoadingPropertyDetail() {
  return (
    <main className="py-10">
      <Container className="flex flex-col gap-10">
        <div className="h-4 w-64 animate-pulse rounded bg-surface" />

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <div className="aspect-[16/10] w-full animate-pulse rounded-2xl bg-surface" />
            <div className="flex gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 w-24 animate-pulse rounded-lg bg-surface" />
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <div className="h-4 w-32 animate-pulse rounded bg-surface" />
              <div className="h-9 w-96 max-w-full animate-pulse rounded bg-surface" />
              <div className="h-4 w-56 animate-pulse rounded bg-surface" />
            </div>
          </div>
          <div className="h-96 animate-pulse rounded-2xl bg-surface" />
        </div>
      </Container>
    </main>
  );
}
