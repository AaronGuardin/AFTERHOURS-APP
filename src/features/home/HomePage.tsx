import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { useTranslation } from "react-i18next";

import { FeaturedBeats } from "./components/FeaturedBeats";
import { BeatDiscoveryPreview } from "./components/BeatDiscoveryPreview";
import { HomeHero } from "./components/HomeHero";
import { ProducerCallout } from "./components/ProducerCallout";
import { GenreSection } from "@/features/genres/components/GenreSection";
import { LicenseOverview } from "@/features/pricing/components/LicenseOverview";

const marketplaceBenefits = [
  "independentSounds",
  "clearLicenses",
  "previewPlayer",
];

export function HomePage() {
  const { t } = useTranslation();
  return (
    <main>
      <HomeHero />

      <Section
        spacing="compact"
        surface="muted"
        className="border-b border-border/70"
        aria-label={t("ui.marketplaceHighlights")}
      >
        <Container width="wide">
          <ul className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3 sm:gap-6">
            {marketplaceBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-brand-highlight"
                  aria-hidden="true"
                />
                {t(`ui.${benefit}`)}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FeaturedBeats />
      <BeatDiscoveryPreview />
      <GenreSection />
      <LicenseOverview />
      <ProducerCallout />
    </main>
  );
}
