import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/accounts/file-{$accountId}.json/settings/$/$testid/tsx/",
)({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();
  console.log(params);
  return <div>Hello "/accounts/file-$accountId.json/edit"!</div>;
}
