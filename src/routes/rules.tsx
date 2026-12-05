import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/LegalDocument";
import { legalData } from "@/data/types";

export const Route = createFileRoute("/rules")({
  head: () => ({
    meta: [
      { title: "Booking Information | Smile Pic Photography" },
      {
        name: "description",
        content:
          "Booking information for weddings, events, and photography services from Smile Pic Photography in Alangulam.",
      },
      { property: "og:title", content: "Booking Information | Smile Pic Photography" },
      {
        property: "og:description",
        content:
          "Booking information for weddings, events, and photography services from Smile Pic Photography in Alangulam.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalDocument title="Booking Information" blocks={legalData.rules} />,
});