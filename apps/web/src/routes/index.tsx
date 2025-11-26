import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div>
      <h1>Welcome to BeyondPDF</h1>
      <p>Your PDF solution powered by TanStack Start and Elysia</p>
    </div>
  );
}
