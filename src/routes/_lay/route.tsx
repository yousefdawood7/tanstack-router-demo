import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_lay")({
  component: () => (
    <div style={{ border: "3px solid blue", padding: 12 }}>
      <b>BLUE: _lay/route.tsx</b>
      <Outlet />
    </div>
  ),
});
