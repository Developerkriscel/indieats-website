import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import logoAsset from "@/assets/indieats-logo.jpeg";

const PRODUCT_LINKS = [
  { label: "Samosa Range", to: "/products" },
  { label: "Tikki & Kebab Range", to: "/products" },
  { label: "Spring Rolls", to: "/products" },
  { label: "Retail Mono Cartons", to: "/products" },
  { label: "Catering Packs", to: "/products" },
  { label: "What We Do", to: "/what-we-do" },
] as const;

const EXPLORE_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Why Us", to: "/why-us" },
  { label: "Recipes & Videos", to: "/recipes" },
  { label: "Blog & Kitchen Notes", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
] as const;

const BOTTOM_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Our Products", to: "/products" },
  { label: "Why Us", to: "/why-us" },
  { label: "Plant Map & Visits", to: "/contact" },
] as const;

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  }

  return (
    <footer className="border-t border-on-dark/10 bg-brand-navy text-brand-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top CTA Banner */}
        <div className="flex flex-col gap-6 border-b border-on-dark/12 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-on-dark sm:text-3xl lg:text-4xl">
              Let&apos;s Stock Your Next{" "}
              <span className="text-primary">Retail &amp; Catering Order.</span>
            </h2>
            <div aria-hidden="true" className="mt-3 flex items-center gap-2">
              <span className="h-0.5 w-10 rounded-full bg-primary" />
              <span className="h-0.5 w-4 rounded-full bg-on-dark/25" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Request a Quote
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-on-dark/25 bg-on-dark/5 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-on-dark transition-colors hover:border-primary/60 hover:bg-on-dark/10"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              WhatsApp Direct
            </a>
          </div>
        </div>

        {/* Middle 4-Column Directory */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.15fr]">
          <div>
            <Link to="/" className="inline-block">
              <img
                src={logoAsset}
                alt="IndiEats"
                className="h-12 w-auto rounded-lg bg-card px-2.5 py-1 object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-dark-muted">
              Authentic Indian frozen samosas, tikkis, and spring rolls crafted for retail mono cartons and bulk catering.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-on-dark-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Plot no.475, next to SBI Bank, Bharthal, Sector 26, Dwarka, New Delhi, 110077</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href="tel: +919211441626" className="transition-colors hover:text-on-dark">
                  +91 9211441626
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:customercare@indieats.co.in" className="transition-colors hover:text-on-dark">
                 customercare@indieats.co.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Monday – Saturday: 9:00 AM – 7:00 PM IST</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-on-dark">
              Our Products
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-on-dark-muted">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-on-dark">
              Explore
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-on-dark-muted">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-on-dark">
              Kitchen Journal
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-on-dark-muted">
              Get occasional product launches, recipes, and trade updates.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-4">
              <div className="flex items-center rounded-xl border border-on-dark/20 bg-on-dark/5 p-1.5 focus-within:border-primary">
                <label htmlFor="footer-journal-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-journal-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Enter business email"
                  className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm text-on-dark placeholder:text-on-dark-muted/70 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Kitchen Journal"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {status === "error" && (
                <p className="mt-2 text-xs text-saffron">Please enter a valid email address.</p>
              )}
              {status === "subscribed" && (
                <p className="mt-2 text-xs text-chutney">
                  Subscribed — we&apos;ll send IndiEats updates here.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal & Quick Links Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-on-dark/12 py-6 text-xs text-on-dark-muted sm:flex-row">
          <p>&copy; 2026 IndiEats Foods. All rights reserved.</p>
          <nav aria-label="Footer quick links" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {BOTTOM_LINKS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-3">
                {idx > 0 && <span aria-hidden="true" className="text-on-dark/30">&bull;</span>}
                <Link to={item.to} className="transition-colors hover:text-on-dark">
                  {item.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
