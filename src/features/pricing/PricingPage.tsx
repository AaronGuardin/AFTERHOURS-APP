import { LicenseOverview } from "./components/LicenseOverview";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export function PricingPage() {
  return (
    <main>
      <Section spacing="compact">
        <Container width="wide">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Pricing and licenses
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Compare common file packages. Actual terms are set by each producer.
          </p>
        </Container>
      </Section>
      <LicenseOverview />
    </main>
  );
}
