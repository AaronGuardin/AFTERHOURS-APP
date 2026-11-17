import { Link, NavLink } from "react-router";

type NavbarLinksProps = {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

const routeLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Beats", to: "/beats", end: false },
];

const sectionLinks = [
  { label: "Producer", to: "/#producers" },
  { label: "Pricing", to: "/#pricing" },
];

export function NavbarLinks({
  orientation = "horizontal",
  onNavigate,
}: NavbarLinksProps) {
  const isVertical = orientation === "vertical";

  return (
    <nav aria-label="Main navigation">
      <ul
        className={`flex ${isVertical ? "flex-col gap-1" : "items-center gap-1"}`}
      >
        {routeLinks.map(({ label, to, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring ${isActive ? "text-foreground" : "text-muted-foreground"} ${isVertical ? "w-full" : ""}`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
        {sectionLinks.map(({ label, to }) => (
          <li key={to}>
            <Link
              to={to}
              onClick={onNavigate}
              className={`inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring ${isVertical ? "w-full" : ""}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
