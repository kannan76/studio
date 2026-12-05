import { siteData, type MarqueeRow } from "@/data/types";

const TICKER_TEXT =
  "SMILE PIC PHOTOGRAPHY - WEDDINGS - EVENTS - PORTRAITS - TAMIL NADU - ALL INDIA - ";

function PolaroidMarqueeRow({ row }: { row: MarqueeRow }) {
  const doubled = [...row.images, ...row.images];
  return (
    <div className="overflow-hidden py-2">
      <div
        className={`spoils-marquee-track gap-4 ${
          row.direction === "right" ? "spoils-marquee-right" : "spoils-marquee-left"
        }`}
      >
        {doubled.map((src, i) => (
          <div key={`${src}-${i}`} className="spoils-polaroid shrink-0">
            <img
              src={src}
              alt=""
              loading="lazy"
              className="block h-44 w-auto object-cover sm:h-64 lg:h-72"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroAndMarquee() {
  const topRows = siteData.marqueeRows.slice(0, 3);
  const bottomRows = siteData.marqueeRows.slice(3, 6);

  return (
    <>
      <section className="pt-0 pb-8 sm:pb-12">
        <div className="relative isolate min-h-[calc(100svh-5rem)] w-full overflow-hidden">
          <img
            src="/img/banner.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 z-0 h-full w-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 z-10 bg-background/55" />
          <div className="relative z-20 mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] flex-col items-center justify-center px-6 text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-foreground/90 uppercase sm:text-xs">
            Alangulam, Tamil Nadu
          </p>
          <h1 className="mt-7 sm:mt-8">
            <img
              src="/smile-pic-logo.svg"
              alt="Smile Pic Photography"
              className="h-16 w-auto sm:h-24 lg:h-28"
            />
          </h1>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#booking"
              className="bg-primary px-6 py-3 text-[11px] font-semibold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-surface-light"
            >
              Book a date
            </a>
            <a
              href="#work"
              className="border border-foreground/70 px-6 py-3 text-[11px] font-semibold tracking-widest text-foreground uppercase transition-colors hover:bg-foreground/10"
            >
              See photos
            </a>
          </div>
          <p className="mt-14 text-[11px] font-semibold tracking-[0.2em] text-foreground/85 uppercase sm:mt-16">
            Photography for every occasion
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {siteData.categories.map((category) => (
              <span key={category.id} className="text-xs font-semibold tracking-wider uppercase">
                {category.label}
              </span>
            ))}
          </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-y border-border/20 py-4 sm:mt-20">
          <div className="spoils-ticker-track">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className="font-display-trophy pr-4 text-xl whitespace-nowrap text-foreground sm:text-2xl"
              >
                {TICKER_TEXT}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-1">
          {topRows.map((row, idx) => (
            <PolaroidMarqueeRow key={`top-${idx}`} row={row} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center sm:py-28">
        <h2 className="font-display-trophy text-2xl leading-tight text-foreground sm:text-4xl lg:text-[44px] lg:leading-[1.2]">
          Smile Pic Photography is run from Ambai Road, Alangulam. We shoot with modern
          professional cameras and edit each set carefully, keeping skin tones and colours natural.
          We work across Tamil Nadu and India, including destination weddings and large events.
        </h2>
      </section>

      <section className="space-y-1 pb-2">
        {bottomRows.map((row, idx) => (
          <PolaroidMarqueeRow key={`bottom-${idx}`} row={row} />
        ))}
      </section>

      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-background px-5 py-24 sm:min-h-[700px]">
        <img
          src={siteData.assets.emailSignupBg}
          alt="Couple photographed at sunset"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 w-full max-w-2xl bg-surface-paper px-6 py-12 text-center text-ink-dark sm:px-14 sm:py-16">
          <h2 className="font-display-trophy text-3xl text-ink-dark sm:text-5xl">
            Let&apos;s plan your shoot
          </h2>
          <p className="mt-4 text-sm text-ink-dark/80 sm:text-base">
            Book online, call, or WhatsApp us to discuss your wedding or event.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <a href="tel:+916382954626" className="bg-ink-dark px-6 py-3 text-[11px] font-semibold tracking-widest text-foreground uppercase transition-opacity hover:opacity-85">
              Call +91 63829 54626
            </a>
            <a href="https://wa.me/918056723261" target="_blank" rel="noreferrer" className="border border-ink-dark px-6 py-3 text-[11px] font-semibold tracking-widest text-ink-dark uppercase transition-opacity hover:opacity-70">
              WhatsApp
            </a>
          </div>
          <p className="mt-6 text-xs text-ink-dark/80">
            +91 80567 23261
            <br />
            Ambai Rd, Nearby City Union Bank, Alangulam, Tenkasi – 627851
          </p>
        </div>
      </section>
    </>
  );
}