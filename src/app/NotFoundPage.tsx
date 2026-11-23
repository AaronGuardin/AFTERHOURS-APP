import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Section spacing="spacious">
        <Container width="narrow">
          <div className="rounded-3xl border border-border/70 bg-card/60 px-6 py-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              404
            </p>
            <h1 className="mt-3 text-3xl font-semibold">
              {t("ui.notFoundTitle")}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("ui.notFoundDescription")}
            </p>
            <Button asChild className="mt-6 rounded-xl">
              <Link to="/">{t("ui.returnHome")}</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
