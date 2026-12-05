import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Instagram } from "lucide-react";
import { siteData } from "@/data/types";

export function JudgesDatesInspiration() {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollSlider = (dir: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <>
      <section className="bg-surface-paper px-6 py-24 text-ink-dark sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-ink-dark sm:text-5xl lg:text-6xl">
              Made for your moments
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-dark/80 sm:text-base">
              A friendly, experienced team for weddings, celebrations, portraits, and events.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.categories.map((category) => (
              <article key={category.id} className="text-center">
                <div className="aspect-[4/4.2] overflow-hidden bg-surface-light">
                  <img
                    src={category.images[0]}
                    alt={`${category.label} photography`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-5 text-sm font-bold tracking-wider text-ink-dark uppercase">{category.label}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full overflow-hidden bg-background">
        <img
          src={siteData.assets.photographerDivider}
          alt="Photographer holding a Leica rangefinder camera"
          loading="lazy"
          className="block h-[360px] w-full object-cover object-center sm:h-[520px] lg:h-[640px]"
        />
      </section>

      <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">
              Visit or book a shoot
            </h2>
            <p className="mt-4 text-sm text-foreground/85 sm:text-base">
              Find our studio in Alangulam or get in touch to plan your photography.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="relative mx-auto aspect-[4/3.6] w-full max-w-lg overflow-hidden lg:col-span-6">
              <iframe
                title="Smile Pic Photography location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3291.8121076656275!2d77.49507369999999!3d8.8640786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc808bf814d513f%3A0xa8c20895ecd8a3ef!2sSmile%20Pic%20Photography!5e1!3m2!1sen!2sin!4v1796440233704!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div className="border-l-2 border-foreground pl-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">Address</p>
                <h3 className="font-display-trophy mt-2 text-2xl text-foreground sm:text-3xl">Alangulam, Tenkasi</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground/85">
                  Ambai Rd, Nearby City Union Bank, Alangulam, Tenkasi – 627851
                </p>
              </div>
              <div className="border-l-2 border-border pl-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">Call or WhatsApp</p>
                <h3 className="font-display-trophy mt-2 text-2xl text-foreground sm:text-3xl">
                  <a href="tel:+916382954626" className="hover:opacity-70">+91 63829 54626</a>
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground/85">
                  <a href="tel:+918056723261" className="underline hover:opacity-70">+91 80567 23261</a>
                </p>
              </div>
              <div className="border-l-2 border-border pl-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">We travel</p>
                <h3 className="font-display-trophy mt-2 text-2xl text-foreground sm:text-3xl">Tamil Nadu &amp; India</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground/85">
                  Destination weddings and large events are welcome.
                </p>
              </div>
              <a
                href="https://www.instagram.com/smile_picphotography"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline hover:opacity-70"
              >
                <Instagram className="size-4" />
                Follow @smile_picphotography
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-paper px-6 py-24 text-center text-ink-dark sm:py-28">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display-trophy text-4xl leading-tight text-ink-dark sm:text-5xl">
            Your story,
            <br />
            beautifully remembered
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm text-ink-dark/80 sm:text-base">
            Tell us what you&apos;re celebrating and we&apos;ll help you plan the right coverage.
          </p>
          <div className="mt-8">
            <Link
              to="/enter"
              className="inline-block bg-ink-dark px-8 py-3.5 text-xs font-semibold tracking-widest text-foreground uppercase transition-opacity hover:opacity-85"
            >
              Book a Shoot
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
          <h2 className="font-display-trophy text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Our Photography
            <br />
            by the Greatest
          </h2>
          <p className="mt-4 max-w-sm text-sm text-foreground/80 sm:text-base">
            A collection of moments, people, and places captured by Smile Pic Photography.
          </p>
        </div>

        <div
          ref={sliderRef}
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {siteData.inspiration.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="spoils-polaroid shrink-0 snap-start"
            >
              <img
                src={src}
                alt={`Inspiration photograph ${i + 1}`}
                loading="lazy"
                className="block h-72 w-auto object-cover sm:h-96 lg:h-[440px]"
              />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-[1440px] justify-end gap-3 px-6 sm:px-10">
          <button
            type="button"
            onClick={() => scrollSlider(-1)}
            aria-label="Previous inspiration photographs"
            className="flex size-11 items-center justify-center rounded-full border border-foreground/70 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollSlider(1)}
            aria-label="Next inspiration photographs"
            className="flex size-11 items-center justify-center rounded-full border border-foreground/70 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </section>
    </>
  );
}