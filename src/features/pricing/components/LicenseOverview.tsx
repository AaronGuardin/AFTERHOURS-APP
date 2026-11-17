import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";

const licenses = [
  {
    name: "MP3 lease",
    description: "A simple compressed file for getting started.",
    includes: ["MP3 file", "Non-exclusive use"],
  },
  {
    name: "WAV lease",
    description: "A high-quality file for a polished release.",
    includes: ["MP3 + WAV files", "Non-exclusive use"],
    featured: true,
  },
  {
    name: "Trackout lease",
    description: "Separate stems for more control in your mix.",
    includes: ["MP3 + WAV files", "Individual stems"],
  },
];

export function LicenseOverview() {
  return (
    <Section
      id="pricing"
      spacing="spacious"
      className="scroll-mt-24"
      aria-labelledby="licenses-heading"
    >
      <Container width="wide">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
            Your sound, your terms
          </p>
          <h2
            id="licenses-heading"
            className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Less fine print. More music.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Compare common file packages before choosing a beat.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-3 lg:gap-4">
          {licenses.map((license) => (
            <article
              key={license.name}
              className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${license.featured ? "border-brand-accent/70 bg-brand-accent/10 shadow-xl shadow-brand-accent/5" : "border-border/70 bg-card/60"}`}
            >
              {license.featured && (
                <span className="mb-3 w-fit rounded-md bg-brand-accent/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-accent">
                  Most flexible
                </span>
              )}
              <h3 className="text-lg font-semibold">{license.name}</h3>
              <p className="mt-2 min-h-10 text-sm text-muted-foreground">
                {license.description}
              </p>
              <ul className="mt-5 space-y-3 border-t border-border/70 pt-4">
                {license.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-brand-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={license.featured ? "default" : "outline"}
                className="mt-6 w-full rounded-xl"
              >
                <Link to="/beats">
                  Explore beats <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Demo overview only. Actual license terms and available files depend on
          each producer.
        </p>
      </Container>
    </Section>
  );
}
