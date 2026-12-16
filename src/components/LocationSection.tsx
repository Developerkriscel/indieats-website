import { ArrowRight, Clock, MapPin, Navigation, Phone, Snowflake, Truck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";

const UNIT = {
  name: "IndiEats Foods — Manufacturing & Dispatch Unit",
  lines: ["Plot no.475, next to SBI Bank", "Bharthal, Sector 26, Dwarka New Delhi, 110077", "India"],
  phone: "+91 9211441626",
  hours: "Mon – Sat · 9:00 AM to 7:00 PM",
  hoursNote: "Sunday visits by appointment",
  mapQuery: "Plot no.475, next to SBI Bank, Bharthal, Sector 26, Dwarka, New Delhi, 110077",
};

const ZONES = [
  "Bhiwandi",
  "Kalyan",
  "Thane",
  "Mumbai City",
  "Navi Mumbai",
  "Vasai-Virar",
  "Pune",
  "Nashik",
  "Pan-India Dispatch",
];

const STATS = [
  { icon: Snowflake, value: "-18°C", label: "Cold chain held end to end" },
  { icon: Truck, value: "48 hr", label: "Dispatch across metro areas" },
  { icon: MapPin, value: "24+", label: "Delivery areas on our own route" },
];

function MapPanel() {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(UNIT.mapQuery)}&output=embed`;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card lg:min-h-[460px]">
      <div className="relative min-h-[320px] flex-1 bg-secondary">
        <iframe
          title="IndiEats manufacturing and dispatch unit location"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 grayscale-[18%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <span className="absolute h-16 w-16 animate-pulse-ring rounded-full bg-primary/45" />
          <span className="absolute h-10 w-10 rounded-full bg-primary/25" />
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <MapPin className="h-4.5 w-4.5" strokeWidth={2} />
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-4 py-3">
        <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-chutney">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-chutney" />
          Now Dispatching
        </p>
        <p className="font-display text-sm font-bold text-card-foreground">
          Frozen carts leaving daily
        </p>
      </div>
    </div>
  );
}

export function LocationSection() {
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(UNIT.mapQuery)}`;

  return (
    <section id="location" className="relative scroll-mt-24 overflow-hidden bg-secondary py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-chutney/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">Come See Us</p>
          <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Where You'll Find IndiEats
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px w-10 bg-primary/50" />
            <span className="h-2 w-2 rounded-full bg-saffron" />
            <span className="h-px w-10 bg-primary/50" />
            <span className="h-2 w-2 rounded-full bg-chutney" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Our kitchen, cold store and dispatch dock sit under one roof — so you can walk the floor,
            taste the range, and load your order the same day.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Manufacturing &amp; Dispatch
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold leading-snug text-card-foreground">
                    {UNIT.name}
                  </p>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-muted-foreground">
                    {UNIT.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="mt-6 grid gap-4 border-t border-dashed border-border pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-chutney/12 text-chutney">
                    <Clock className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-card-foreground">
                      Office Hours
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{UNIT.hours}</p>
                    <p className="text-xs text-muted-foreground/80">{UNIT.hoursNote}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron/15 text-saffron">
                    <Phone className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-card-foreground">
                      Order Desk
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-wide text-card-foreground">
                      {UNIT.phone}
                    </p>
                    <p className="text-xs text-muted-foreground/80">Rate card on call</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-card-foreground transition-colors duration-300 hover:border-primary/50 hover:text-primary"
                >
                  Plan a Visit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 border-t border-dashed border-border pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-card-foreground">
                  We deliver to
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ZONES.map((zone) => (
                    <span
                      key={zone}
                      className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-card-foreground/80 transition-colors duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={140}>
            <MapPanel />
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STATS.map((stat, idx) => (
            <Reveal key={stat.value} delayMs={idx * 90}>
              <div className="group flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                  <stat.icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="font-display text-xl font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
