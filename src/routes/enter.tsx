import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/enter")({
  head: () => ({
    meta: [
      { title: "Book a Shoot | Smile Pic Photography" },
      {
        name: "description",
        content:
          "Plan wedding, event, and portrait photography with Smile Pic Photography in Alangulam, Tamil Nadu.",
      },
      { property: "og:title", content: "Book a Shoot | Smile Pic Photography" },
      {
        property: "og:description",
        content:
          "Plan wedding, event, and portrait photography with Smile Pic Photography in Alangulam, Tamil Nadu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookingPage,
});

function BookingPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("Wedding");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      setError("Please add your name and phone number.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const bookingMessage = [
      "Hello Smile Pic Photography, I would like to enquire about a shoot.",
      `Name: ${firstName.trim()} ${lastName.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : "",
      `Shoot type: ${eventType}`,
      eventDate ? `Date: ${eventDate}` : "",
      location.trim() ? `Location: ${location.trim()}` : "",
      message.trim() ? `Details: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/918056723261?text=${encodeURIComponent(bookingMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setError("");
    setSubmitted(true);
  };

  return (
    <section className="bg-background px-6 py-20 text-foreground sm:px-10 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="font-display-trophy text-4xl text-foreground sm:text-5xl lg:text-6xl">
            Book a Shoot
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-foreground/85 sm:text-base">
            Tell us a little about your occasion. We&apos;ll continue the conversation with you on
            WhatsApp and help plan the coverage.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-foreground/85">
          <a href="tel:+916382954626" className="underline hover:opacity-70">+91 63829 54626</a>
          <a href="tel:+918056723261" className="underline hover:opacity-70">+91 80567 23261</a>
          <a
            href="https://www.instagram.com/smile_picphotography"
            target="_blank"
            rel="noreferrer"
            className="underline hover:opacity-70"
          >
            Instagram
          </a>
        </div>

        {submitted ? (
          <div className="mt-16 border border-border bg-secondary p-10 text-center">
            <h2 className="font-display-trophy text-2xl text-foreground">Your enquiry is ready</h2>
            <p className="mt-3 text-sm text-foreground/85">
              WhatsApp should have opened with your details. Send the message to reach our team.
            </p>
            <a
              href="https://wa.me/918056723261"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-primary px-6 py-3 text-xs font-semibold tracking-widest text-primary-foreground uppercase"
            >
              Open WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-16 space-y-6" noValidate>
            <h2 className="text-xs font-bold tracking-[0.16em] text-foreground uppercase">
              Your Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First Name *"
                aria-label="First name"
                required
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
              <input
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Last Name *"
                aria-label="Last name"
                required
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone Number *"
                aria-label="Phone number"
                required
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email (optional)"
                aria-label="Email"
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
            </div>

            <h2 className="pt-4 text-xs font-bold tracking-[0.16em] text-foreground uppercase">
              Shoot Details
            </h2>
            <select
              value={eventType}
              onChange={(event) => setEventType(event.target.value)}
              aria-label="Type of photography"
              className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-foreground focus:outline-none"
            >
              <option>Wedding</option>
              <option>Pre-wedding</option>
              <option>Event</option>
              <option>Portrait</option>
              <option>Family</option>
              <option>Other</option>
            </select>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="date"
                value={eventDate}
                onChange={(event) => setEventDate(event.target.value)}
                aria-label="Event date"
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground focus:border-foreground focus:outline-none"
              />
              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Event location"
                aria-label="Event location"
                className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
            </div>
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Anything else we should know?"
              aria-label="Additional details"
              className="w-full border border-input bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
            <button
              type="submit"
              className="w-full bg-primary py-4 text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-surface-light"
            >
              Continue on WhatsApp
            </button>
          </form>
        )}
      </div>
    </section>
  );
}