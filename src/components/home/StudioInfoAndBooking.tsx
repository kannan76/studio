import { useEffect, useState } from "react";
import { format, startOfDay } from "date-fns";
import { Copy, Instagram, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Calendar } from "@/components/ui/calendar";

const facts = [
  ["Studio", "Ambai Road, Alangulam, Tenkasi"],
  ["Coverage", "Tamil Nadu and across India"],
  ["Specialities", "Weddings, portraits, families, and events"],
  ["Editing", "Careful edits with natural skin tones and colour"],
];

const process = [
  ["01", "Choose a date", "Pick a date in the calendar and send us your enquiry."],
  ["02", "Share the details", "Tell us about the occasion, location, and the coverage you need."],
  ["03", "Enjoy your day", "We photograph the moments and people that matter to you."],
  ["04", "Relive the moments", "Your images are edited carefully and shared with you."],
];

const equipment = [
  ["Sony", "Professional camera systems for portraits, ceremonies, and events."],
  ["Canon", "Camera and lens options for a range of photography needs."],
  ["DJI", "Aerial photography and video for suitable venues and conditions."],
];

const faqs = [
  ["Which areas do you serve?", "We are based in Alangulam and work across Tamil Nadu and India, including destination weddings and large events."],
  ["What kinds of photography can I book?", "We photograph weddings, pre-wedding sessions, maternity, babies, birthdays, family portraits, festivals, events, and outdoor shoots. Videography, drone, and candid coverage can also be discussed."],
  ["How do I enquire about a date?", "Choose a date in the booking calendar and continue to WhatsApp with your enquiry. We will confirm availability with you directly."],
  ["Can you travel to our venue?", "Yes. Share the venue and event details so we can discuss travel and coverage."],
  ["How are the photos edited?", "Each set is edited carefully, keeping skin tones and colours natural."],
];

const sampleReviews = [
  ["Arun Kumar", "Alangulam", "The team made the day feel relaxed and captured the little moments alongside the main celebrations."],
  ["Priya M.", "Tenkasi", "We loved looking back through the photographs. The colours felt natural and the family moments stood out."],
  ["Dinesh Raj", "Tirunelveli", "Communication was clear from the start, and the photographs tell the story of the day beautifully."],
  ["Kavitha S.", "Surandai", "A warm and thoughtful experience, with lovely candid moments from our celebration."],
  ["Feroz Ahmed", "Thoothukudi", "The team handled a busy event with care and captured so many moments with our guests."],
];

export function StudioInfoAndBooking() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const today = startOfDay(new Date());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let animationContext: { revert: () => void } | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapModule, scrollTriggerModule]) => {
        if (cancelled) return;
        const gsap = gsapModule.gsap;
        gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);
        animationContext = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: 22 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                ease: "power2.out",
                scrollTrigger: { trigger: element, start: "top 88%", once: true },
              }
            );
          });
        });
      }
    );

    return () => {
      cancelled = true;
      animationContext?.revert();
    };
  }, []);

  const bookingLink = selectedDate
    ? `https://wa.me/918056723261?text=${encodeURIComponent(
        `Hello Smile Pic Photography, I would like to enquire about booking ${format(selectedDate, "EEEE, d MMMM yyyy")} for a photoshoot.`
      )}`
    : null;

  const copyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      toast.success("Phone number copied.");
    } catch {
      toast.error("Could not copy the phone number.");
    }
  };

  return (
    <>
      <section id="about" className="bg-surface-paper px-6 py-24 text-ink-dark sm:px-10 sm:py-32" data-reveal>
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-ink-dark sm:text-5xl lg:text-6xl">About Smile Pic</h2>
            <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-ink-dark/80 sm:text-base">
              Smile Pic Photography is run from Ambai Road, Alangulam. We shoot with modern professional cameras and edit each set carefully, keeping skin tones and colours natural. We work across Tamil Nadu and India, including destination weddings and large events.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-2 border-t border-ink-dark/20 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="text-[11px] font-semibold tracking-widest uppercase">{label}</dt>
                <dd className="text-sm text-ink-dark/80 sm:text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="process" className="bg-background px-6 py-24 sm:px-10 sm:py-32" data-reveal>
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">The Process</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-foreground/80 sm:text-base">From your first message to photographs you can return to.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([number, title, description]) => (
              <article key={number} className="border-t border-border py-6">
                <p className="text-xs font-semibold tracking-widest text-muted-foreground">{number}</p>
                <h3 className="font-display-trophy mt-4 text-2xl text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="equipment" className="bg-surface-paper px-6 py-24 text-ink-dark sm:px-10 sm:py-32" data-reveal>
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-ink-dark sm:text-5xl lg:text-6xl">Our Equipment</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-dark/80 sm:text-base">Modern professional equipment for stills and video.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {equipment.map(([name, description]) => (
              <article key={name} className="border-t border-ink-dark/25 py-6">
                <h3 className="font-display-trophy text-3xl text-ink-dark">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-dark/80">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="bg-background px-6 py-24 sm:px-10 sm:py-32" data-reveal>
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">Book a Date</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-foreground/80 sm:text-base">Choose a preferred date. We will confirm availability with you on WhatsApp.</p>
          </div>
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6 border border-border p-4 sm:p-8">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={{ before: today }}
              className="mx-auto"
            />
            {selectedDate && <p className="text-sm text-foreground">Selected: {format(selectedDate, "EEEE, d MMMM yyyy")}</p>}
            {bookingLink ? (
              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className="bg-primary px-6 py-3 text-[11px] font-semibold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-surface-light"
              >
                Continue on WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="bg-primary px-6 py-3 text-[11px] font-semibold tracking-widest text-primary-foreground uppercase opacity-50"
              >
                Choose a date
              </button>
            )}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-surface-paper px-6 py-24 text-ink-dark sm:px-10 sm:py-32" data-reveal>
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-ink-dark sm:text-5xl lg:text-6xl">Contact</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-dark/80 sm:text-base">Talk with us about your date, venue, or photography plans.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              {["+91 63829 54626", "+91 80567 23261"].map((phone) => (
                <div key={phone} className="flex items-center justify-between gap-4 border-b border-ink-dark/20 pb-5">
                  <a href={`tel:${phone.replaceAll(" ", "")}`} className="inline-flex items-center gap-3 text-base font-semibold hover:opacity-70">
                    <Phone className="size-4" />
                    {phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyPhone(phone)}
                    aria-label={`Copy ${phone}`}
                    title="Copy phone number"
                    className="flex size-10 items-center justify-center border border-ink-dark/50 transition-colors hover:bg-ink-dark/5"
                  >
                    <Copy className="size-4" />
                  </button>
                </div>
              ))}
              <address className="not-italic text-sm leading-relaxed text-ink-dark/80">
                Ambai Rd, Nearby City Union Bank,<br />Alangulam, Tenkasi – 627851
              </address>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold tracking-wider uppercase">
                <a href="https://www.google.com/maps/search/?api=1&query=Smile+Pic+Photography+Alangulam" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline hover:opacity-70">
                  <MapPin className="size-4" />Maps
                </a>
                <a href="https://www.instagram.com/smile_picphotography" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline hover:opacity-70">
                  <Instagram className="size-4" />Instagram
                </a>
                <a href="https://wa.me/918056723261" target="_blank" rel="noreferrer" className="underline hover:opacity-70">WhatsApp</a>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-surface-light">
              <iframe
                title="Smile Pic Photography location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3291.8121076656275!2d77.49507369999999!3d8.8640786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc808bf814d513f%3A0xa8c20895ecd8a3ef!2sSmile%20Pic%20Photography!5e1!3m2!1sen!2sin!4v1796440233704!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-background px-6 py-20 text-center sm:px-10 sm:py-24" data-reveal>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl">Reviews</h2>
          <p className="mt-3 text-xs text-muted-foreground">
            Example testimonials with fictional names.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
            {sampleReviews.map(([name, location, quote]) => (
              <article key={location} className="border border-border bg-secondary p-6">
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
                  “{quote}”
                </blockquote>
                <p className="mt-5 text-xs font-semibold tracking-wider text-foreground uppercase">
                  {name}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">{location} · Sample name</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-background px-6 py-24 sm:px-10 sm:py-32" data-reveal>
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">FAQs</h2>
          </div>
          <Accordion type="single" collapsible className="mt-8 border-t border-border">
            {faqs.map(([question, answer], index) => (
              <AccordionItem key={question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-foreground">{question}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-foreground/80">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
