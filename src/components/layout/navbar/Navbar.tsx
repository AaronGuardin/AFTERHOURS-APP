import { Container } from "@/components/layout/Container";

import { MobileMenu } from "./MobileMenu";
import { NavbarActions } from "./NavbarActions";
import { NavbarLinks } from "./NavbarLinks";
import { NavbarLogo } from "./NavbarLogo";
import { NavbarSearch } from "./NavbarSearch";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 shadow-sm shadow-foreground/[0.02] backdrop-blur-xl">
      <Container width="wide" className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center gap-0 sm:gap-1">
          <NavbarLogo />

          <div className="hidden flex-1 justify-center md:flex">
            <NavbarLinks />
          </div>

          <NavbarSearch />
          <NavbarActions />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
