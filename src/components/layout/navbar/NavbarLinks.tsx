import { NavLink } from "react-router";

type NavbarLinksProps = {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

const routeLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Beats", to: "/beats", end: false },
  { label: "Producers", to: "/producers", end: false },
  { label: "Genres", to: "/genres", end: false },
  { label: "Pricing", to: "/pricing", end: false },
];

export function NavbarLinks({
  orientation = "horizontal",
  onNavigate,
}: NavbarLinksProps) {
  const isVertical = orientation === "vertical";

  return (
    <nav aria-label="Main navigation">
      <ul
        className={`flex ${isVertical ? "flex-col gap-1" : "items-center gap-2"}`}
      >
        {routeLinks.map(({ label, to, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `relative inline-flex min-h-10 items-center rounded-lg px-3 text-[13px] font-medium transition-colors outline-none hover:bg-accent/70 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring ${isActive ? "text-foreground after:absolute after:right-3 after:bottom-0 after:left-3 after:h-0.5 after:rounded-full after:bg-brand-highlight" : "text-muted-foreground"} ${isVertical ? "w-full" : ""}`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
