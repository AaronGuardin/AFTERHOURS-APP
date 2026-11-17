import { Container } from "@/components/layout/Container";

import { MobileMenu } from "./MobileMenu";
import { NavbarActions } from "./NavbarActions";
import { NavbarAnnouncement } from "./NavbarAnnouncement";
import { NavbarLinks } from "./NavbarLinks";
import { NavbarLogo } from "./NavbarLogo";
import { NavbarSearch } from "./NavbarSearch";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 shadow-sm shadow-foreground/[0.04] backdrop-blur-xl">
      <NavbarAnnouncement />

      <div className="border-b border-border/70 bg-background/90">
        <Container width="wide">
          <div className="flex h-[4.5rem] items-center gap-1 sm:gap-2">
            <NavbarLogo />
            <NavbarSearch />
            <div className="ml-1 flex shrink-0 items-center border-l border-border/70 pl-1 sm:ml-3 sm:pl-3">
              <NavbarActions />
            </div>
            <MobileMenu />
          </div>
        </Container>
      </div>

      <div className="hidden bg-muted/20 md:block">
        <Container width="wide">
          <div className="flex h-11 items-center">
            <NavbarLinks />
          </div>
        </Container>
      </div>
    </header>
  );
}
