import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { siteData } from "@/data/types";
import { ContactModal, CookiesModal } from "./SiteModals";

interface SiteShellContextValue {
  openContact: () => void;
  openCookies: () => void;
}

const SiteShellContext = createContext<SiteShellContextValue>({
  openContact: () => {},
  openCookies: () => {},
});

export function useSiteShell() {
  return useContext(SiteShellContext);
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const showNavLogo = !isHome || scrolled;

  return (
    <SiteShellContext.Provider
      value={{ openContact: () => setContactOpen(true), openCookies: () => setCookiesOpen(true) }}
    >
      <header className="fixed inset-x-0 top-0 z-40 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid h-20 max-w-[1440px] grid-cols-3 items-center px-5 sm:px-10">
          <nav aria-label="Primary" className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-1 text-foreground md:hidden"
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
            <div className="hidden items-center gap-6 md:flex">
              <Link
                to="/"
                className="text-xs font-medium tracking-wider text-foreground/90 uppercase transition-opacity hover:opacity-70"
              >
                Home
              </Link>
              <Link
                to="/entries"
                className="text-xs font-medium tracking-wider text-foreground/90 uppercase transition-opacity hover:opacity-70"
              >
                Portfolio
              </Link>
              <a
                href="/#booking"
                className="text-xs font-medium tracking-wider text-foreground/90 uppercase transition-opacity hover:opacity-70"
              >
                Book
              </a>
            </div>
          </nav>

          <div className="flex justify-center">
            <Link
              to="/"
              aria-label="Smile Pic Photography home"
              className={`transition-opacity duration-300 ${showNavLogo ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <img
                src="/smile-pic-logo.svg"
                alt="Smile Pic Photography"
                className="h-6 w-auto sm:h-10"
              />
            </Link>
          </div>

          <div className="flex items-center justify-end gap-4">
            <div className="hidden text-right text-xs leading-tight italic lg:block">
              <p className="font-medium text-foreground">Natural colour.</p>
              <p className="text-foreground/85">True moments.</p>
            </div>
            <a
              href="tel:+916382954626"
              className="bg-primary px-4 py-3 text-[11px] font-semibold tracking-wider text-primary-foreground uppercase transition-colors hover:bg-surface-light sm:px-6"
            >
              Call Now
            </a>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-6 py-6 md:hidden">
            <div className="flex flex-col gap-5">
              <Link to="/" className="font-display-trophy text-2xl text-foreground">
                Home
              </Link>
              <Link to="/entries" className="font-display-trophy text-2xl text-foreground">
                Portfolio
              </Link>
              <a href="/#booking" className="font-display-trophy text-2xl text-foreground">
                Book a Shoot
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactOpen(true);
                }}
                className="font-display-trophy text-left text-2xl text-foreground"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="min-h-screen pt-20">{children}</main>

      <a
        href="https://wa.me/918056723261"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Smile Pic Photography on WhatsApp"
        title="WhatsApp"
        className="fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center bg-primary text-primary-foreground shadow-lg transition-opacity hover:opacity-85"
      >
        <MessageCircle className="size-6" />
      </a>

      <footer className="relative overflow-hidden bg-background text-foreground">
        <img
          src={siteData.assets.footerBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-20 pb-10 sm:px-10">
          <div className="flex flex-col items-center text-center">
            <img
              src="/smile-pic-logo.svg"
              alt="Smile Pic Photography"
              className="h-20 w-auto sm:h-28"
            />
            <nav
              aria-label="Footer"
              className="mt-16 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-semibold tracking-wider uppercase"
            >
              <Link to="/" className="hover:opacity-75">
                Home
              </Link>
              <Link to="/entries" className="hover:opacity-75">
                Portfolio
              </Link>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="uppercase hover:opacity-75"
              >
                Contact
              </button>
              <a
                href="https://www.instagram.com/smile_picphotography"
                target="_blank"
                rel="noreferrer"
                className="hover:opacity-75"
              >
                Instagram
              </a>
            </nav>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-foreground/40 pt-6 text-xs text-foreground/85 sm:flex-row">
            <p>© 2026 Smile Pic Photography. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Smile+Pic+Photography+Alangulam"
                target="_blank"
                rel="noreferrer"
                className="underline hover:opacity-75"
              >
                Get Directions
              </a>
              <button type="button" onClick={() => setCookiesOpen(true)} className="underline hover:opacity-75">
                Cookies Settings
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <CookiesModal open={cookiesOpen} onClose={() => setCookiesOpen(false)} />
    </SiteShellContext.Provider>
  );
}