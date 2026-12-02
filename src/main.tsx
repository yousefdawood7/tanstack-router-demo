import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { tableDevtoolsPlugin } from "@tanstack/react-table-devtools";
import { apiClient } from "./lib/api";
import App from "./App";
import { Toaster } from "react-hot-toast";

export const router = createRouter({
  routeTree,

  context: {
    api: apiClient,
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
    <TanStackDevtools
      plugins={[tableDevtoolsPlugin()]}
      config={{ position: "bottom-right" }}
    />
    <Toaster />
  </StrictMode>,
);
