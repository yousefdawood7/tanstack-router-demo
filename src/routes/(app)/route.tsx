import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)")({
  component: () => (
    <div style={{ border: "3px solid red", padding: 12 }}>
      <b>RED: (app)/route.tsx</b>
      <Outlet />
    </div>
  ),
});
