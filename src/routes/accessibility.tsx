import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/LegalDocument";
import { legalData } from "@/data/types";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility | Smile Pic Photography" },
      {
        name: "description",
        content: "Accessibility information and contact details for Smile Pic Photography.",
      },
      { property: "og:title", content: "Accessibility | Smile Pic Photography" },
      {
        property: "og:description",
        content: "Accessibility information and contact details for Smile Pic Photography.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalDocument title="Accessibility" blocks={legalData.accessibility} />,
});