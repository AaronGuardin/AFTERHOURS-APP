import { Link } from "react-router";
import { ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  selectCartSubtotal,
  useCartStore,
} from "@/features/cart/store/cart.store";

type CartPopoverProps = {
  placement?: "header" | "menu";
  onNavigate?: () => void;
};

export function CartPopover({
  placement = "header",
  onNavigate,
}: CartPopoverProps) {
  const { t } = useTranslation();
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = selectCartSubtotal(items);

  function handleCheckout() {
    toast.info(t("cart.checkoutUnavailableBackend"));
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        {placement === "menu" ? (
          <Button
            type="button"
            variant="outline"
            className="w-full justify-between"
            aria-label={t("cart.openCartCount", { count: items.length })}
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag aria-hidden="true" />
              {t("nav.cart")}
            </span>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs tabular-nums">
              {items.length}
            </span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="relative hidden md:inline-flex"
            aria-label={t("cart.cartCount", { count: items.length })}
            title={t("nav.cart")}
          >
            <ShoppingBag aria-hidden="true" />
            {items.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-brand-highlight px-1 text-[10px] font-semibold leading-none text-white">
                {items.length > 99 ? "99+" : items.length}
              </span>
            )}
          </Button>
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-[min(24rem,calc(100vw-2rem))] p-0"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/70 p-4">
          <div>
            <h2 className="font-semibold">{t("cart.yourCart")}</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("cart.beatCountDemo", { count: items.length })}
            </p>
          </div>
          {items.length > 0 && (
            <Button type="button" variant="ghost" size="sm" onClick={clearCart}>
              {t("cart.clearCart")}
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="px-5 py-8 text-center">
            <ShoppingBag
              aria-hidden="true"
              className="mx-auto size-6 text-muted-foreground"
            />
            <p className="mt-3 text-sm font-medium">{t("cart.emptyTitle")}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("cart.emptyDescription")}
            </p>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-4 rounded-lg"
            >
              <Link to="/beats" onClick={onNavigate}>
                {t("common.browseBeats")}
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="max-h-72 divide-y divide-border/70 overflow-y-auto px-4">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <img
                    src={item.artwork}
                    alt=""
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {item.producer} ·{" "}
                      {t("cart.licenseLease", {
                        license: item.license.toUpperCase(),
                      })}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-brand-highlight">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t("cart.removeItem", { title: item.title })}
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>

            <div className="border-t border-border/70 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {t("cart.subtotal")}
                </span>
                <span className="font-semibold tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <Button
                type="button"
                className="mt-3 w-full"
                onClick={handleCheckout}
              >
                {t("cart.checkout")}
              </Button>
              <Button asChild variant="link" size="sm" className="mt-1 w-full">
                <Link to="/cart" onClick={onNavigate}>
                  {t("cart.openFullCart")}
                </Link>
              </Button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                {t("cart.checkoutDemoDisclaimer")}
              </p>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}
