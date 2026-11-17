import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

import { SignUpForm } from "./components/SignUpForm";

export function SignUpPage() {
  return (
    <main>
      <Section spacing="spacious">
        <Container width="narrow">
          <div className="mx-auto max-w-md rounded-3xl border border-border/70 bg-card/70 p-6 shadow-xl shadow-black/10 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              Join the community
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Create an account
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              This form previews the account flow. Credentials are not sent or
              stored.
            </p>
            <div className="mt-6">
              <SignUpForm />
            </div>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                className="font-medium text-brand-accent hover:underline"
                to="/sign-in"
              >
                Sign in
              </Link>
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
