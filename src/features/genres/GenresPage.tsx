import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useTranslation } from "react-i18next";

import { GenreSection } from "./components/GenreSection";

export function GenresPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Section spacing="compact">
        <Container width="wide">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("genres.pageTitle")}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("genres.pageDescription")}
          </p>
        </Container>
      </Section>
      <GenreSection />
    </main>
  );
}
