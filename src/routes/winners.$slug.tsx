import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/winners/$slug")({
  beforeLoad: () => {
    throw redirect({ to: "/entries" });
  },
});