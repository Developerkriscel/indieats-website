import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import plateSamosa from "@/assets/plate-samosa.jpg";
import plateNaan from "@/assets/plate-naan.jpg";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import heroFeast from "@/assets/hero-feast.jpg";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS, type ProductCategory } from "@/data/indiato";

interface RangeCardConfig {
  category: ProductCategory;
  posterWord: string;
  tagline: string;
  image: string;
  surfaceClass: string;
  panelClass: string;
}

const RANGE_CARDS: RangeCardConfig[] = [
  {
    category: "Samosa Range",
    posterWord: "SAMOSA",
    tagline: "Hand-folded Punjabi, Indo-Chinese & Hyderabadi samosas paired with chutney.",
    image: plateSamosa,
    surfaceClass: "bg-brand-navy text-brand-navy-foreground",
    panelClass: "bg-brand-navy/92",
  },
  {
    category: "Tikki & Kebab Range",
    posterWord: "TIKKI",
    tagline: "Crisp chana-filled Aloo Tikki & Sabudana Tikki ready in minutes.",
    image: samosaPlatter,
    surfaceClass: "bg-primary text-primary-foreground",
    panelClass: "bg-primary/92",
  },
  {
    category: "Spring Rolls",
    posterWord: "ROLLS",
    tagline: "Golden crunchy Veg Spring Rolls served with sweet chilli dip.",
    image: heroFeast,
    surfaceClass: "bg-chutney text-chutney-foreground",
    panelClass: "bg-chutney/92",
  },
  {
    category: "Parantha Range",
    posterWord: "PARATHA",
    tagline: "Flaky Aloo Pyaz, Mix Veg, Paneer & Homestyle layered parathas.",
    image: breadsVeggies,
    surfaceClass: "bg-saffron text-saffron-foreground",
    panelClass: "bg-saffron/92",
  },
  {
    category: "Naan",
    posterWord: "NAAN",
    tagline: "Blistered Plain, Garlic & Chilli Coriander Naan in retail & family packs.",
    image: plateNaan,
    surfaceClass: "bg-brand-navy text-brand-navy-foreground",
    panelClass: "bg-brand-navy/92",
  },
  {
    category: "Cut Vegetables",
    posterWord: "VEGGIES",
    tagline: "12 farm-fresh IQF cut Indian vegetables—okra, peas, karela, palak & more.",
    image: breadsVeggies,
    surfaceClass: "bg-chutney text-chutney-foreground",
    panelClass: "bg-chutney/92",
  },
];

export function SignatureRanges() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Six Signature Ranges
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Every IndiEats pack is portioned for consistent crunch, homestyle flavour, and effortless kitchen prep.
          </p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-primary hover:underline">
          See all {PRODUCTS.length} products →
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {RANGE_CARDS.map((card, idx) => {
          const count = PRODUCTS.filter((p) => p.category === card.category).length;
          return (
            <Reveal key={card.category} delayMs={idx * 75}>
              <Link
                to="/products"
                className={`group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${card.surfaceClass}`}
              >
                {/* Default state: the dish photo fills the card */}
                <img
                  src={card.image}
                  alt={card.category}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/35 transition-opacity duration-500 group-hover:opacity-0"
                />

                {/* Hover state: brand panel with the written text slides up over the photo */}
                <div
                  className={`pointer-events-none absolute inset-0 flex translate-y-6 flex-col justify-between p-6 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${card.panelClass}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 260"
                    className="pointer-events-none absolute left-1/2 top-0 h-full w-40 -translate-x-1/2 opacity-20"
                  >
                    <path
                      d="M55 -10 L135 -10 L135 55 L55 110 L135 165 L135 235 L55 270"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-1 items-center justify-center">
                    <span className="select-none text-center font-display text-5xl font-black uppercase leading-none tracking-tighter opacity-95 transition-transform delay-75 duration-500 group-hover:scale-105 sm:text-6xl">
                      {card.posterWord}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display text-lg font-bold leading-snug">{card.category}</h3>
                    <p className="mt-1 text-xs leading-relaxed opacity-85">{card.tagline}</p>
                  </div>
                </div>

                {/* Always-visible top bar */}
                <div className="relative z-20 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-white/95">
                  <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
                    {count} {count === 1 ? "Product" : "Products"}
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-background/20 text-white transition-transform duration-300 group-hover:rotate-45 group-hover:bg-background/30">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
