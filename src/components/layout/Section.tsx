import type { HTMLAttributes, PropsWithChildren } from "react";

type SectionProps = PropsWithChildren<
  HTMLAttributes<HTMLElement> & {
    surface?: "default" | "muted";
    spacing?: "none" | "compact" | "default" | "spacious";
  }
>;

export function Section({
  children,
  className,
  surface = "default",
  spacing = "default",
  ...props
}: SectionProps) {
  const surfaceClass = surface === "muted" ? "bg-muted/40" : "";
  const spacingClass = {
    none: "",
    compact: "py-5 sm:py-6 lg:py-8",
    default: "py-12 sm:py-14 lg:py-20",
    spacious: "py-16 sm:py-20 lg:py-24",
  }[spacing];

  return (
    <section
      className={`${spacingClass} ${surfaceClass} ${className ?? ""}`}
      {...props}
    >
      {children}
    </section>
  );
}
