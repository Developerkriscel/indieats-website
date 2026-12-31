import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    q: "What is the minimum order quantity?",
    a: "Retail buyers can start with a single carton of any SKU. For wholesale, catering and distribution we supply from 10 cartons upward, and dedicated bulk pricing applies above 100 cartons.",
  },
  {
    q: "How long do IndiEats products stay fresh?",
    a: "Every product holds its taste and texture for 9 to 12 months from packing when stored at -18°C. Each carton is printed with the batch number, packing date and best-before date.",
  },
  {
    q: "How should I store the products at home or in my shop?",
    a: "Keep everything frozen at -18°C or colder, ideally in a deep freezer or commercial visicooler. Once a pack has thawed, cook it and do not refreeze it.",
  },
  {
    q: "Do I need to thaw before cooking?",
    a: "No. Samosas, tikkis, kebabs, spring rolls and parathas go straight from the freezer into the oil, tawa or oven. For naan, a light 5-minute thaw gives the softest result.",
  },
  {
    q: "Which packing options do you offer?",
    a: "Printed mono cartons, retail pouches, family packs and bulk catering cartons. Private-label and custom weight packing can be arranged for distributors and chain buyers.",
  },
  {
    q: "Do you supply shops, restaurants and caterers?",
    a: "Yes. We regularly supply retail stores, cloud kitchens, hotels, banquet caterers and regional distributors, with a wholesale rate card and fixed supply schedule on request.",
  },
  {
    q: "Are all the products pure vegetarian?",
    a: "Yes. Every IndiEats product is pure vegetarian and made in a dedicated veg facility. Onion-garlic-free variants are available on request for Jain and temple catering.",
  },
  {
    q: "Which areas do you deliver to?",
    a: "We deliver on our own cold chain across the city and nearby districts, and dispatch pan-India in insulated cartons for bulk and distribution orders.",
  },
];

const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const DOT_ANGLES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

function Mandala({ className, reverse = false }: { className?: string; reverse?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={`animate-spin-slow ${className ?? ""}`}
      style={reverse ? { animationDirection: "reverse" } : {}}
    >
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
      <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="1" strokeDasharray="5 9" opacity="0.65" />
      <circle cx="100" cy="100" r="6" fill="currentColor" opacity="0.45" />
      {PETAL_ANGLES.map((a) => (
        <g key={a} transform={`rotate(${a} 100 100)`}>
          <ellipse cx="100" cy="55" rx="7" ry="17" stroke="currentColor" strokeWidth="1" opacity="0.75" />
        </g>
      ))}
      {DOT_ANGLES.map((a) => (
        <g key={a} transform={`rotate(${a} 100 100)`}>
          <circle cx="100" cy="72" r="2.5" fill="currentColor" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-brand-navy py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <Mandala className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 text-saffron/25 sm:h-96 sm:w-96" />
      <Mandala
        reverse
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 text-primary/25 sm:h-96 sm:w-96"
      />
      <Mandala
        reverse
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 text-primary/20 sm:h-96 sm:w-96"
      />
      <Mandala className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 text-saffron/20 sm:h-96 sm:w-96" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-saffron">Good to Know</p>
          <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-on-dark sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px w-10 bg-primary/50" />
            <span className="h-2 w-2 rounded-full bg-saffron" />
            <span className="h-px w-10 bg-primary/50" />
            <span className="h-2 w-2 rounded-full bg-primary" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm text-on-dark-muted sm:text-base">
            Everything about ordering, storage, packing and supply — answered. Still unsure? Our team replies the same day.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = open === idx;
              return (
                <Reveal key={item.q} delayMs={idx * 60}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isOpen ? "border-primary/60 bg-on-dark/10" : "border-on-dark/15 bg-on-dark/5 hover:border-on-dark/35"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="font-display text-base font-bold text-on-dark sm:text-lg">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen ? "rotate-180 bg-primary text-primary-foreground" : "bg-on-dark/10 text-on-dark"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-on-dark-muted sm:px-6 sm:text-[15px]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={150} className="lg:sticky lg:top-24">
            <div className="rounded-3xl border border-on-dark/15 bg-gradient-to-br from-on-dark/12 to-on-dark/5 p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <MessageCircleQuestion className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-on-dark">Still have questions?</h3>
              <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
                Tell us the SKU, quantity and delivery area — we'll send the rate card, packing specs and a sample pack.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
              >
                Talk to Our Team
              </Link>
              <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-on-dark-muted/75">
                Retail · Wholesale · Catering
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
