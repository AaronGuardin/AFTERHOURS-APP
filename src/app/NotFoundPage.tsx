import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <main>
      <Section spacing="spacious">
        <Container width="narrow">
          <div className="rounded-3xl border border-border/70 bg-card/60 px-6 py-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              404
            </p>
            <h1 className="mt-3 text-3xl font-semibold">
              This page is off the beat.
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              The page may have moved or is not part of this demo.
            </p>
            <Button asChild className="mt-6 rounded-xl">
              <Link to="/">Return home</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
