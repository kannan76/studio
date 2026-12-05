import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { siteData } from "@/data/types";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches every Smile Pic Photography page route instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const paths = [
      "/",
      "/rules",
      "/entries",
      "/enter",
      "/terms",
      "/privacy",
      "/accessibility",
      "/winners/kessel-run",
      "/entries/shes-out-west-i",
    ];

    for (const path of paths) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });

  it("uses local photography assets across all six services", () => {
    expect(siteData.categories).toHaveLength(6);
    expect(siteData.inspiration).toHaveLength(27);
    expect(siteData.categories.every((category) => category.images.every((image) => image.startsWith("/img/")))).toBe(true);
    expect(siteData.marqueeRows).toHaveLength(6);
    expect(siteData.inspiration.every((image) => image.startsWith("/img/"))).toBe(true);
  });
});
