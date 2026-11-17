import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

import { SignInForm } from "./components/SignInForm";

export function SignInPage() {
  return (
    <main>
      <Section spacing="spacious">
        <Container width="narrow">
          <div className="mx-auto max-w-md rounded-3xl border border-border/70 bg-card/70 p-6 shadow-xl shadow-black/10 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              Welcome back
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Sign in
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Account access is a frontend preview; sign-in is not connected.
            </p>
            <div className="mt-6">
              <SignInForm />
            </div>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              New to AFTERHOURS?{" "}
              <Link
                className="font-medium text-brand-accent hover:underline"
                to="/sign-up"
              >
                Create an account
              </Link>
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
