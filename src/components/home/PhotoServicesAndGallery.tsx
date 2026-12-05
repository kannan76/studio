import { useEffect, useState, type SyntheticEvent } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { siteData } from "@/data/types";

const services = [
  { title: "Weddings", description: "The ceremony, the people, and every moment in between.", image: "/img/01.jpg" },
  { title: "Pre-Wedding", description: "Relaxed portraits before your big day.", image: "/img/03.jpg" },
  { title: "Maternity", description: "A thoughtful way to remember this chapter.", image: "/img/06.jpg" },
  { title: "Baby Shoots", description: "Small details and early milestones, captured gently.", image: "/img/08.jpg" },
  { title: "Birthdays", description: "A lively record of the people and celebration.", image: "/img/09.jpg" },
  { title: "Family Portraits", description: "Natural portraits for the whole family.", image: "/img/10.jpg" },
  { title: "Festivals", description: "Colour, rituals, and shared traditions.", image: "/img/12.webp" },
  { title: "Events", description: "Coverage for gatherings both large and small.", image: "/img/14.webp" },
  { title: "Outdoor Shoots", description: "Portrait sessions in places you love.", image: "/img/16.jpg" },
  { title: "Videography", description: "Moving images that bring the day back to life.", image: "/img/18.webp" },
  { title: "Drone Photography", description: "Aerial perspectives for suitable locations and events.", image: "/img/21.webp" },
  { title: "Candid Photography", description: "Unposed moments and genuine expressions.", image: "/img/23.webp" },
];

export function PhotoServicesAndGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const photos = siteData.inspiration;
  const activePhoto = activePhotoIndex === null ? null : photos[activePhotoIndex];

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhotoIndex(null);
      if (event.key === "ArrowLeft") {
        setActivePhotoIndex((current) =>
          current === null ? null : (current - 1 + photos.length) % photos.length
        );
      }
      if (event.key === "ArrowRight") {
        setActivePhotoIndex((current) =>
          current === null ? null : (current + 1) % photos.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhotoIndex, photos.length]);

  const blockSaving = (event: SyntheticEvent<HTMLImageElement>) => {
    event.preventDefault();
  };

  return (
    <>
      <section id="services" data-reveal className="bg-background px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">
              Photography Services
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-foreground/85 sm:text-base">
              Tell us what you are celebrating and we will help plan the coverage.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-8">
            {services.map((service) => (
              <article key={service.title} className="text-center">
                <div className="spoils-polaroid">
                  <img
                    src={service.image}
                    alt={`${service.title} by Smile Pic Photography`}
                    loading="lazy"
                    draggable={false}
                    onContextMenu={blockSaving}
                    onDragStart={blockSaving}
                    className="aspect-[4/5] w-full bg-surface-light object-contain"
                  />
                </div>
                <h3 className="mt-4 text-xs font-bold tracking-wider text-foreground uppercase sm:text-sm">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-foreground/75 sm:text-sm">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" data-reveal className="bg-surface-paper px-6 py-24 text-ink-dark sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-ink-dark sm:text-5xl lg:text-6xl">
              Our Work
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-dark/80 sm:text-base">
              A selection of moments photographed by Smile Pic Photography.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {photos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                onClick={() => setActivePhotoIndex(index)}
                aria-label={`Open photo ${index + 1} of ${photos.length}`}
                className="spoils-polaroid group block w-full text-left"
              >
                <img
                  src={photo}
                  alt={`Smile Pic Photography gallery image ${index + 1}`}
                  loading="lazy"
                  draggable={false}
                  onContextMenu={blockSaving}
                  onDragStart={blockSaving}
                  className="aspect-[4/5] w-full bg-surface-light object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${activePhotoIndex + 1} of ${photos.length}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActivePhotoIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            aria-label="Close photo viewer"
            title="Close"
            className="absolute top-4 right-4 flex size-11 items-center justify-center border border-white/60 text-white transition-colors hover:bg-white/10 sm:top-6 sm:right-6"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photo"
            title="Previous photo"
            className="absolute left-3 flex size-11 items-center justify-center border border-white/60 text-white transition-colors hover:bg-white/10 sm:left-8"
          >
            <ArrowLeft className="size-5" />
          </button>
          <figure className="flex max-h-full max-w-[calc(100%-5rem)] flex-col items-center">
            <img
              src={activePhoto}
              alt={`Smile Pic Photography gallery image ${activePhotoIndex + 1}`}
              draggable={false}
              onContextMenu={blockSaving}
              onDragStart={blockSaving}
              className="max-h-[78vh] max-w-full object-contain"
            />
            <figcaption className="mt-4 text-xs text-white/80">
              {activePhotoIndex + 1} / {photos.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % photos.length)}
            aria-label="Next photo"
            title="Next photo"
            className="absolute right-3 flex size-11 items-center justify-center border border-white/60 text-white transition-colors hover:bg-white/10 sm:right-8"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
