import { ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import {
  selectCartSubtotal,
  useCartStore,
} from "@/features/cart/store/cart.store";

export function CartPage() {
  const { t } = useTranslation();
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = selectCartSubtotal(items);

  return (
    <main>
      <Section spacing="spacious" aria-labelledby="cart-heading">
        <Container width="default">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
            {t("cart.selections")}
          </p>
          <h1
            id="cart-heading"
            className="mt-2 text-4xl font-semibold tracking-tight"
          >
            {t("nav.cart")}
          </h1>

          {items.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card/40 px-6 py-12 text-center">
              <ShoppingBag
                aria-hidden="true"
                className="mx-auto size-8 text-muted-foreground"
              />
              <h2 className="mt-4 text-lg font-semibold">
                {t("cart.emptyTitle")}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {t("cart.emptyPageDescription")}
              </p>
              <Button asChild className="mt-5 rounded-xl">
                <Link to="/beats">{t("common.exploreBeats")}</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="mt-8 divide-y divide-border/70 rounded-2xl border border-border/70 bg-card/40 px-4 sm:px-6">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="flex items-center gap-4 py-4"
                  >
                    <img
                      src={item.artwork}
                      alt=""
                      className="size-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="truncate font-semibold">{item.title}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.producer} ·{" "}
                        {t("cart.licenseLease", {
                          license: item.license.toUpperCase(),
                        })}
                      </p>
                    </div>
                    <p className="font-semibold tabular-nums">
                      ${item.price.toFixed(2)}
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={t("cart.removeTitle", { title: item.title })}
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </article>
                ))}
              </div>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Button type="button" variant="ghost" onClick={clearCart}>
                    {t("cart.clearCart")}
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/beats">{t("cart.continueBrowsing")}</Link>
                  </Button>
                </div>
                <div className="flex items-center justify-between gap-6 rounded-xl border border-border/70 bg-card p-4 sm:min-w-80">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("cart.demoSubtotal")}
                    </p>
                    <p className="mt-1 text-xl font-semibold tabular-nums">
                      ${subtotal.toFixed(2)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() =>
                      toast.info(t("cart.checkoutUnavailableBackend"))
                    }
                  >
                    {t("cart.checkout")}
                  </Button>
                </div>
              </div>
              <p className="mt-3 text-right text-xs text-muted-foreground">
                {t("cart.checkoutDemoDisclaimer")}
              </p>
            </>
          )}
        </Container>
      </Section>
    </main>
  );
}
