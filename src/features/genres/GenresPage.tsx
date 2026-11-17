import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";

import { GenreSection } from "./components/GenreSection";

export function GenresPage() {
  return (
    <main>
      <Section spacing="compact">
        <Container width="wide">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Browse by genre
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Find the style that fits your next idea.
          </p>
        </Container>
      </Section>
      <GenreSection />
    </main>
  );
}
