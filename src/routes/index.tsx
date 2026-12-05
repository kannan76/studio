import { createFileRoute } from "@tanstack/react-router";
import { HeroAndMarquee } from "@/components/home/HeroAndMarquee";
import { PhotoServicesAndGallery } from "@/components/home/PhotoServicesAndGallery";
import { StudioInfoAndBooking } from "@/components/home/StudioInfoAndBooking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smile Pic Photography | Alangulam, Tamil Nadu" },
      {
        name: "description",
        content:
          "Smile Pic Photography offers wedding, event, and portrait photography in Alangulam, across Tamil Nadu, and throughout India.",
      },
      { property: "og:title", content: "Smile Pic Photography | Alangulam, Tamil Nadu" },
      {
        property: "og:description",
        content:
          "Smile Pic Photography offers wedding, event, and portrait photography in Alangulam, across Tamil Nadu, and throughout India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroAndMarquee />
      <PhotoServicesAndGallery />
      <StudioInfoAndBooking />
    </>
  );
}
