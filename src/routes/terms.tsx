import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/LegalDocument";
import { legalData } from "@/data/types";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms | Smile Pic Photography" },
      {
        name: "description",
        content: "Service and booking information for Smile Pic Photography clients.",
      },
      { property: "og:title", content: "Terms | Smile Pic Photography" },
      {
        property: "og:description",
        content: "Service and booking information for Smile Pic Photography clients.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalDocument title="Terms" blocks={legalData.terms} />,
});