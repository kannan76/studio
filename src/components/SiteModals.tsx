import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

const COOKIES_KEY = "smile_pic_cookie_prefs";

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    const inquiry = `Hello Smile Pic Photography, this is ${firstName.trim()} ${lastName.trim()} (${email.trim()}). ${message.trim()}`;
    window.open(
      `https://wa.me/918056723261?text=${encodeURIComponent(inquiry)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
    toast.success("Your message is ready to send on WhatsApp.");
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6 backdrop-blur-sm">
      <button
        type="button"
        onClick={resetAndClose}
        aria-label="Close contact modal"
        className="absolute top-6 right-6 p-2 text-foreground/80 transition-opacity hover:opacity-100"
      >
        <X className="size-7" />
      </button>
      <div className="w-full max-w-xl">
        <h2 className="font-display-trophy text-center text-3xl text-foreground sm:text-5xl">
          Get in touch
        </h2>
        {submitted ? (
          <div className="mt-8 border border-border bg-secondary p-8 text-center">
            <p className="text-base text-foreground">
              WhatsApp should have opened with your message. Send it to reach Smile Pic Photography.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 bg-primary px-6 py-3 text-xs font-semibold tracking-wider text-primary-foreground uppercase"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                aria-label="First name"
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
                aria-label="Last name"
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              aria-label="Email"
              className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
            />
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              aria-label="Message"
              className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
            <button
              type="submit"
              className="w-full bg-primary py-3.5 text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-surface-light"
            >
              Continue on WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function CookiesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!open) return;
    try {
      const saved = localStorage.getItem(COOKIES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { analytics?: boolean; marketing?: boolean };
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
      }
    } catch {
      // ignore storage errors
    }
  }, [open]);

  if (!open) return null;

  const savePrefs = (nextAnalytics: boolean, nextMarketing: boolean) => {
    try {
      localStorage.setItem(
        COOKIES_KEY,
        JSON.stringify({ essential: true, analytics: nextAnalytics, marketing: nextMarketing })
      );
    } catch {
      // ignore storage errors
    }
    toast.success("Cookie preferences saved.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-6 backdrop-blur-sm">
      <div className="relative w-full max-w-lg border border-border bg-background p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cookies settings"
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground"
        >
          <X className="size-5" />
        </button>
        <h2 className="font-display-trophy text-2xl text-foreground">Cookies Settings</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          We use essential cookies to make our site work. With your consent, we may also use
          non-essential cookies to improve user experience and analyze website traffic.
        </p>
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <p className="text-sm font-medium text-foreground">Essential Cookies</p>
              <p className="text-xs text-muted-foreground">Always active for core site operation</p>
            </div>
            <span className="text-xs tracking-wider text-muted-foreground uppercase">Required</span>
          </div>
          <label className="flex cursor-pointer items-center justify-between border-b border-border pb-3">
            <div>
              <p className="text-sm font-medium text-foreground">Analytics Cookies</p>
              <p className="text-xs text-muted-foreground">Help us understand gallery visits</p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="size-4 accent-primary"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between pb-2">
            <div>
              <p className="text-sm font-medium text-foreground">Marketing Cookies</p>
              <p className="text-xs text-muted-foreground">Photography updates and studio news</p>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="size-4 accent-primary"
            />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => savePrefs(false, false)}
            className="border border-border px-4 py-2.5 text-xs font-semibold tracking-wider text-foreground uppercase hover:bg-secondary"
          >
            Decline All
          </button>
          <button
            type="button"
            onClick={() => savePrefs(analytics, marketing)}
            className="bg-primary px-5 py-2.5 text-xs font-semibold tracking-wider text-primary-foreground uppercase hover:bg-surface-light"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}