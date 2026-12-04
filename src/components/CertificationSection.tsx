import {
  BadgeCheck,
  ClipboardCheck,
  FileBadge,
  FlaskConical,
  Leaf,
  QrCode,
  ShieldCheck,
  Snowflake,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";

type Accent = "primary" | "chutney" | "saffron" | "navy";

const ACCENTS: Record<Accent, { text: string; soft: string; border: string; glow: string }> = {
  primary: {
    text: "text-primary",
    soft: "bg-primary/10",
    border: "group-hover:border-primary/50",
    glow: "bg-primary/15",
  },
  chutney: {
    text: "text-chutney",
    soft: "bg-chutney/10",
    border: "group-hover:border-chutney/50",
    glow: "bg-chutney/15",
  },
  saffron: {
    text: "text-saffron",
    soft: "bg-saffron/12",
    border: "group-hover:border-saffron/55",
    glow: "bg-saffron/18",
  },
  navy: {
    text: "text-brand-navy",
    soft: "bg-brand-navy/8",
    border: "group-hover:border-brand-navy/40",
    glow: "bg-brand-navy/12",
  },
};

const CERTIFICATES = [
  {
    id: "fssai",
    name: "FSSAI Licence",
    issuer: "Food Safety & Standards Authority of India",
    arcLabel: "FSSAI · FOOD SAFETY LICENCE",
    number: "10021045003921",
    meta: "Central Licence · Manufacturing & Storage",
    valid: "Valid till 31 Mar 2028",
    accent: "primary" as Accent,
    icon: ShieldCheck,
  },
  {
    id: "iso",
    name: "ISO 22000:2018",
    issuer: "Bureau of Indian Standards",
    arcLabel: "ISO 22000 · FOOD SAFETY MGMT",
    number: "IS 22000 / 04-2026",
    meta: "Food safety management system",
    valid: "Valid till 12 Nov 2027",
    accent: "chutney" as Accent,
    icon: BadgeCheck,
  },
  {
    id: "haccp",
    name: "HACCP Certification",
    issuer: "HACCP International",
    arcLabel: "HACCP · CRITICAL CONTROL POINTS",
    number: "HACCP-IN-7742",
    meta: "Verified on every production line",
    valid: "Valid till 08 Aug 2027",
    accent: "saffron" as Accent,
    icon: ClipboardCheck,
  },
  {
    id: "gst",
    name: "GST & Udyam Registration",
    issuer: "Government of India",
    arcLabel: "GSTIN · UDYAM · TRADE LICENCE",
    number: "27AAECI4821K1ZP",
    meta: "Registered MSME · Small Enterprise",
    valid: "Active since 2021",
    accent: "navy" as Accent,
    icon: FileBadge,
  },
];

const GUARANTEES = [
  { icon: Snowflake, text: "Unbroken cold chain held at -18°C from our freezer to yours" },
  { icon: FlaskConical, text: "Every batch lab-tested for quality and shelf life" },
  { icon: Leaf, text: "Dedicated pure-vegetarian manufacturing facility" },
  { icon: QrCode, text: "Batch code on each pack for full traceability" },
];

const BADGES = [
  "FSSAI Licensed",
  "ISO 22000 Certified",
  "HACCP Compliant",
  "100% Pure Vegetarian",
  "Cold Chain -18°C",
  "Batch Traceable",
  "Lab Tested",
  "Made in India",
];

function Seal({
  id,
  label,
  icon: Icon,
  className = "",
}: {
  id: string;
  label: string;
  icon: typeof ShieldCheck;
  className?: string;
}) {
  const teeth = Array.from({ length: 30 }, (_, i) => (i / 30) * Math.PI * 2);

  return (
    <div className={`relative h-24 w-24 shrink-0 ${className}`}>
      <svg viewBox="0 0 140 168" className="h-full w-full animate-seal-breathe" aria-hidden="true">
        <defs>
          <path id={`cert-arc-${id}`} d="M70,108 A38,38 0 1,1 70,32 A38,38 0 1,1 70,108" fill="none" />
        </defs>
        <path d="M56,104 L44,160 L64,146 L70,160 L70,104 Z" fill="currentColor" opacity="0.7" />
        <path d="M84,104 L96,160 L76,146 L70,160 L70,104 Z" fill="currentColor" opacity="0.45" />
        {teeth.map((a, i) => (
          <circle
            key={i}
            cx={70 + 50 * Math.cos(a)}
            cy={70 + 50 * Math.sin(a)}
            r="4.2"
            fill="currentColor"
            opacity="0.85"
          />
        ))}
        <circle cx="70" cy="70" r="47" fill="currentColor" opacity="0.09" />
        <circle cx="70" cy="70" r="47" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="70" cy="70" r="43" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
        <circle
          cx="70"
          cy="70"
          r="27"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="3 4"
          opacity="0.7"
        />
        <text
          fontSize="8.5"
          fontWeight="800"
          letterSpacing="1.1"
          fill="currentColor"
          textAnchor="middle"
        >
          <textPath href={`#cert-arc-${id}`} startOffset="50%">
            {label}
          </textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-[42%] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <Icon className="h-6 w-6" strokeWidth={1.7} />
      </span>
    </div>
  );
}

function Guilloche({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={`animate-guilloche ${className}`}>
      <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1 7" />
      <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 8" />
      <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="22" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <ellipse
            key={i}
            cx={100 + 67 * Math.cos(a)}
            cy={100 + 67 * Math.sin(a)}
            rx="6"
            ry="14"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.7"
            transform={`rotate(${(a * 180) / Math.PI + 90} ${100 + 67 * Math.cos(a)} ${100 + 67 * Math.sin(a)})`}
          />
        );
      })}
    </svg>
  );
}

export function CertificationSection() {
  return (
    <section id="certifications" className="relative scroll-mt-24 overflow-hidden bg-background py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <Guilloche className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 text-brand-navy/10 sm:h-96 sm:w-96" />
      <Guilloche
        className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 text-saffron/20 sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">Quality Assured</p>
          <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Certificates &amp; Licences
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px w-10 bg-primary/50" />
            <span className="h-2 w-2 rounded-full bg-saffron" />
            <span className="h-px w-10 bg-primary/50" />
            <span className="h-2 w-2 rounded-full bg-chutney" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            IndiEats is licensed, certified and audited at every step — from the spice mill to the
            frozen carton at your door. Our paperwork is as carefully packed as our food.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((cert, idx) => {
            const accent = ACCENTS[cert.accent];
            return (
              <Reveal key={cert.id} delayMs={idx * 90}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl ${accent.border}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${accent.glow} opacity-60`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/5 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        {cert.issuer}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold leading-tight text-card-foreground">
                        {cert.name}
                      </h3>
                    </div>
                    <Seal id={cert.id} label={cert.arcLabel} icon={cert.icon} className={accent.text} />
                  </div>

                  <dl className="relative mt-6 space-y-2.5 border-t border-dashed border-border pt-4 text-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-muted-foreground">Licence No.</dt>
                      <dd className="truncate font-semibold tracking-wide text-card-foreground tabular-nums">
                        {cert.number}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 text-muted-foreground">Validity</dt>
                      <dd className="shrink-0 font-semibold text-card-foreground">{cert.valid}</dd>
                    </div>
                  </dl>

                  <p className="relative mt-3 text-xs leading-relaxed text-muted-foreground">{cert.meta}</p>

                  <div className="relative mt-auto pt-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ${accent.soft} ${accent.text}`}
                    >
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="cert-carousel relative mt-14 overflow-hidden rounded-2xl border border-border bg-secondary py-4">
          <div className="cert-marquee animate-cert-marquee flex w-max items-center gap-10 pr-10">
            {[...BADGES, ...BADGES].map((badge, i) => (
              <span
                key={`${badge}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.22em] text-brand-navy/70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {badge}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-secondary to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-secondary to-transparent"
          />
        </div>

        <Reveal delayMs={120} className="mt-12">
          <div className="grid gap-8 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-card-foreground">
                Every carton is backed by paperwork
              </h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                We share certificates, test reports and packing specs with retailers, cloud kitchens,
                caterers and distributors before the first order.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {GUARANTEES.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chutney/12 text-chutney">
                      <item.icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <span className="text-sm leading-snug text-card-foreground/85">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
              <p className="font-display text-lg font-bold text-brand-navy">Need a copy?</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us the documents you need and we'll email them the same day.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
              >
                Request Documents
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
