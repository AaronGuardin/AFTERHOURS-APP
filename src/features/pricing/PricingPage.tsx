import { LicenseOverview } from "./components/LicenseOverview";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { useTranslation } from "react-i18next";

export function PricingPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Section spacing="compact">
        <Container width="wide">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("pricing.pageTitle")}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("pricing.pageDescription")}
          </p>
        </Container>
      </Section>
      <LicenseOverview />
    </main>
  );
}
