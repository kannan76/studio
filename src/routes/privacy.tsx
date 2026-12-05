import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/LegalDocument";
import { legalData } from "@/data/types";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy | Smile Pic Photography" },
      {
        name: "description",
        content: "Privacy information for booking inquiries sent to Smile Pic Photography through WhatsApp.",
      },
      { property: "og:title", content: "Privacy | Smile Pic Photography" },
      {
        property: "og:description",
        content: "Privacy information for booking inquiries sent to Smile Pic Photography through WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalDocument title="Privacy" blocks={legalData.privacy} />,
});