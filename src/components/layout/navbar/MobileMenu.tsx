import { useState } from "react";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next";

import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { NavbarActions } from "./NavbarActions";
import { NavbarLinks } from "./NavbarLinks";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={t(
            isOpen ? "common.closeNavigation" : "common.openNavigation",
          )}
        >
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="md:hidden">
        <SheetHeader>
          <SheetTitle className="text-lg font-semibold tracking-tight">
            AFTERHOURS
          </SheetTitle>
          <SheetDescription>
            {t("common.mobileMenuDescription")}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1">
          <NavbarLinks orientation="vertical" onNavigate={closeMenu} />
        </div>

        <div className="border-t border-border/70 pt-4">
          <div className="mb-3 flex items-center justify-between gap-3 px-3">
            <span className="text-sm">{t("preferences.language")}</span>
            <LanguageSwitcher />
          </div>
          <NavbarActions placement="menu" onNavigate={closeMenu} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
