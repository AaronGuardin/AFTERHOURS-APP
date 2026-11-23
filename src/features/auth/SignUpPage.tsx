import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

import { SignUpForm } from "./components/SignUpForm";

export function SignUpPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Section spacing="spacious">
        <Container width="narrow">
          <div className="mx-auto max-w-md rounded-3xl border border-border/70 bg-card/70 p-6 shadow-xl shadow-black/10 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("auth.joinCommunity")}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              {t("auth.createAccount")}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("auth.signUpDescription")}
            </p>
            <div className="mt-6">
              <SignUpForm />
            </div>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              {t("auth.alreadyHaveAccount")}{" "}
              <Link
                className="font-medium text-brand-accent hover:underline"
                to="/sign-in"
              >
                {t("common.login")}
              </Link>
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
