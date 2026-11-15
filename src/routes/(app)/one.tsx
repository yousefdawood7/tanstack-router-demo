import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/one")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/(app)/one"!</div>;
}
