import { createFileRoute, Link } from "@tanstack/react-router";
import z from "zod";

const searchParamSchema = z.object({
  sortBy: z.enum(["price", "created_at", "updated_at"]),
  stars: z.number().min(1).max(5).catch(10),
});

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
  validateSearch: searchParamSchema,
  errorComponent: () => {
    return <h1>Error Sucker</h1>;
  },
});

function RouteComponent() {
  return (
    <Link
      to="/posts"
      search={{
        sortBy: "price",
        stars: 2,
      }}
    >
      RIGHT HERE
    </Link>
  );
}
