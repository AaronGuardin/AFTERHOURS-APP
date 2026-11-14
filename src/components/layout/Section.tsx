import type { HTMLAttributes, PropsWithChildren } from "react";

import { Container } from "./Container";

type SectionProps = PropsWithChildren<
  HTMLAttributes<HTMLElement> & {
    width?: "narrow" | "default" | "wide" | "full";
    surface?: "default" | "muted";
  }
>;

export function Section({
  children,
  className,
  width,
  surface = "default",
  ...props
}: SectionProps) {
  const surfaceClass = surface === "muted" ? "bg-muted/40" : "";

  return (
    <section
      className={`py-12 sm:py-14 lg:py-20 ${surfaceClass} ${className ?? ""}`}
      {...props}
    >
      <Container width={width}>{children}</Container>
    </section>
  );
}
