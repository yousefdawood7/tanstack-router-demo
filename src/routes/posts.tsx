import { createFileRoute, Outlet } from "@tanstack/react-router";
import { getAllPosts } from "../services/posts";

export const Route = createFileRoute("/posts")({
  component: RouteComponent,
  beforeLoad: () => {
    return {
      api: {
        getAllPosts,
      },
    };
  },
});

function RouteComponent() {
  return <Outlet />;
}
