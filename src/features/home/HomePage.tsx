import { Container } from "../../components/layout/Container";
import { toast } from "sonner";

export function HomePage() {
  function handleTestToast() {
    toast.success("Toast is working!");
  }

  return (
    <main>
      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Welcome to AFTERHOURS
          </h1>

          <p className="mt-4 text-muted-foreground">Discover your next beat.</p>

          <button
            type="button"
            onClick={handleTestToast}
            className="mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            Test Toast
          </button>
        </Container>
      </section>
    </main>
  );
}
