import { useState } from "react";
import { siteData, type CategoryId } from "@/data/types";

export function PrizesAndCategories() {
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>("speed");

  const activeCategory =
    siteData.categories.find((c) => c.id === activeCategoryId) ?? siteData.categories[0]!;

  return (
    <>
      <section className="relative overflow-hidden bg-background pt-24 pb-0 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-25 select-none"
        >
          <div className="spoils-backing-left">
            <img src={siteData.assets.prizesBacking} alt="" className="h-[420px] max-w-none" />
            <img src={siteData.assets.prizesBacking} alt="" className="h-[420px] max-w-none" />
          </div>
          <div className="spoils-backing-right">
            <img src={siteData.assets.prizesBacking} alt="" className="h-[420px] max-w-none" />
            <img src={siteData.assets.prizesBacking} alt="" className="h-[420px] max-w-none" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="text-7xl font-black tracking-tight text-foreground italic sm:text-8xl lg:text-[120px] lg:leading-none">
            SMILE PIC
          </p>
          <h2 className="font-display-trophy mt-5 text-3xl text-foreground sm:text-5xl">
            Photography, thoughtfully captured
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-foreground/85 sm:text-base">
            Modern professional cameras, careful editing, natural skin tones, and colours that stay
            true to the moment.
          </p>

          <div className="mx-auto mt-10 max-w-lg">
            <h3 className="text-xs font-bold tracking-[0.16em] text-foreground uppercase">
              From Alangulam, across India
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              Based on Ambai Road, we travel throughout Tamil Nadu and India for destination
              weddings, family celebrations, and large events.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 items-end gap-4 sm:mt-20 sm:gap-7">
            <div className="flex flex-col items-center">
              <p className="text-[11px] font-semibold tracking-wider text-foreground/90 uppercase sm:text-xs">
                WEDDINGS
              </p>
              <p className="mt-1 text-center text-sm font-semibold text-foreground italic sm:text-base">
                Every moment, naturally
              </p>
              <div className="mt-4 h-28 w-full bg-surface-paper sm:h-36" />
            </div>

            <div className="flex flex-col items-center">
              <p className="text-[11px] font-semibold tracking-wider text-foreground/90 uppercase sm:text-xs">
                EVENTS
              </p>
              <p className="mt-1 text-center text-sm font-semibold text-foreground italic sm:text-base">
                Stories worth keeping
              </p>
              <div className="mt-4 flex h-44 w-full items-center justify-center bg-surface-paper p-5 sm:h-56">
                <span className="font-display-trophy text-center text-3xl text-foreground sm:text-5xl">
                  Smile Pic
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <p className="text-[11px] font-semibold tracking-wider text-foreground/90 uppercase sm:text-xs">
                PORTRAITS
              </p>
              <p className="mt-1 text-center text-sm font-semibold text-foreground italic sm:text-base">
                Warm, honest expressions
              </p>
              <div className="mt-4 h-16 w-full bg-surface-paper sm:h-20" />
            </div>
          </div>
        </div>
      </section>

      <section aria-hidden="true" className="w-full overflow-hidden bg-background">
        <img
          src={siteData.assets.negativeFilm}
          alt=""
          loading="lazy"
          className="block h-56 w-full object-cover object-center sm:h-80 lg:h-[420px]"
        />
      </section>

      <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">
              Photography Services
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-foreground/85 sm:text-base">
              From wedding celebrations to portraits and events, made personal to you.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="order-2 flex flex-col items-center lg:order-1 lg:col-span-4 lg:items-start">
              <div className="spoils-polaroid w-64 -rotate-3 transition-transform duration-500 sm:w-72">
                <img
                  src={activeCategory.images[0]}
                  alt={`${activeCategory.label} showcase 1`}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <p className="mt-8 max-w-sm text-center text-sm leading-relaxed text-foreground/85 lg:text-left">
                {activeCategory.description}
              </p>
            </div>

            <div className="order-1 flex flex-wrap justify-center gap-4 lg:order-2 lg:col-span-4 lg:flex-col lg:items-center lg:gap-5">
              {siteData.categories.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveCategoryId(cat.id)}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`font-display-trophy text-2xl transition-all sm:text-4xl lg:text-5xl ${
                      isActive
                        ? "text-foreground underline decoration-2 underline-offset-8"
                        : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="order-3 flex flex-col items-center gap-6 lg:col-span-4 lg:items-end">
              <div className="spoils-polaroid w-72 rotate-2 transition-transform duration-500 sm:w-80">
                <img
                  src={activeCategory.images[1]}
                  alt={`${activeCategory.label} showcase 2`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="spoils-polaroid w-60 -rotate-2 transition-transform duration-500 sm:w-64">
                <img
                  src={activeCategory.images[2]}
                  alt={`${activeCategory.label} showcase 3`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}