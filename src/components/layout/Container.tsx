import type { HTMLAttributes, PropsWithChildren } from "react";

type ContainerWidth = "narrow" | "default" | "wide" | "full";

type ContainerProps = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & { width?: ContainerWidth }
>;

const widthClasses: Record<ContainerWidth, string> = {
  narrow: "max-w-3xl",
  default: "max-w-7xl",
  wide: "max-w-screen-2xl",
  full: "max-w-none",
};

export function Container({
  children,
  width = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${widthClasses[width]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </div>
  );
}
