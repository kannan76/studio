import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/entries/$slug")({
  beforeLoad: () => {
    throw redirect({ to: "/entries" });
  },
});