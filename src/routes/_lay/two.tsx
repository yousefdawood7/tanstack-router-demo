import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_lay/two")({
  component: () => <div>Page TWO</div>,
});
