import { Container } from "../../components/layout/Container";

export function HomePage() {
  return (
    <main>
      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Welcome to AFTERHOURS
          </h1>

          <p className="mt-4 text-muted-foreground">Discover your next beat.</p>
        </Container>
      </section>
    </main>
  );
}
