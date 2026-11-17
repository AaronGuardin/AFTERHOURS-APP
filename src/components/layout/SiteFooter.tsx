import { Link } from "react-router";

import { Container } from "./Container";

const footerGroups = [
  {
    title: "Discover",
    links: [
      { label: "Browse beats", to: "/beats" },
      { label: "Producers", to: "/producers" },
      { label: "Genres", to: "/genres" },
    ],
  },
  {
    title: "For creators",
    links: [
      { label: "Sell beats", to: "/sell" },
      { label: "License guide", to: "/pricing" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/25">
      <Container width="wide" className="py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              className="inline-flex rounded-sm text-lg font-bold tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              AFTERHOURS
              <span
                className="mb-3 ml-1.5 size-1.5 rounded-full bg-brand-highlight"
                aria-hidden="true"
              />
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              For the music that happens next.
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-semibold">{group.title}</h2>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.label}`}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AFTERHOURS. All rights reserved.</p>
          <p>Independent music marketplace · Frontend demo</p>
        </div>
      </Container>
    </footer>
  );
}
