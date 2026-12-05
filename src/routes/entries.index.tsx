import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { siteData, type CategoryId } from "@/data/types";

export const Route = createFileRoute("/entries/")({
  head: () => ({
    meta: [
      { title: "Photography Portfolio | Smile Pic Photography" },
      {
        name: "description",
        content:
          "Explore wedding, event, portrait, and destination photography from Smile Pic Photography in Alangulam, Tamil Nadu.",
      },
      { property: "og:title", content: "Photography Portfolio | Smile Pic Photography" },
      {
        property: "og:description",
        content:
          "Explore wedding, event, portrait, and destination photography from Smile Pic Photography in Alangulam, Tamil Nadu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>("speed");
  const activeCategory =
    siteData.categories.find((category) => category.id === activeCategoryId) ??
    siteData.categories[0]!;

  return (
    <section className="bg-background px-6 pt-16 pb-24 text-foreground sm:px-10 sm:pt-20 sm:pb-32">
      <div className="mx-auto max-w-[1360px]">
        <div className="text-center">
          <h1 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">
            Photography Portfolio
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-foreground/85 sm:text-base">
            Wedding, event, portrait, and destination photography, captured with care and edited
            with natural colour.
          </p>
        </div>

        <div role="tablist" aria-label="Photography services" className="mt-10 flex flex-wrap justify-center gap-3">
          {siteData.categories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategoryId(category.id)}
                className={`border px-5 py-2.5 text-[11px] font-semibold tracking-widest uppercase transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-foreground/75 bg-transparent text-foreground hover:bg-foreground/10"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <h2 className="font-display-trophy text-3xl text-foreground sm:text-4xl">
            {activeCategory.label}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/85">
            {activeCategory.description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory.images.map((image, index) => (
            <div key={`${activeCategory.id}-${image}`} className="spoils-polaroid">
              <img
                src={image}
                alt={`${activeCategory.label} photograph ${index + 1}`}
                loading="lazy"
                className="mx-auto max-h-[380px] w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/enter"
            className="inline-block bg-primary px-8 py-3.5 text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-opacity hover:opacity-85"
          >
            Book a Shoot
          </Link>
        </div>
      </div>
    </section>
  );
}