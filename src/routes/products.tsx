import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import plateSamosa from "@/assets/plate-samosa.jpg";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import springRollsAsset from "@/assets/spring-rolls.jpg.asset.json";
import alooTikkiAsset from "@/assets/aloo-tikki.jpg.asset.json";
import sabudanaTikkiAsset from "@/assets/sabudana-tikki.jpg.asset.json";
import {
  OUR_PRODUCT_CATEGORIES,
  OUR_PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from "@/data/indiato";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products — IndiEats Frozen Food Catalogue" },
      { name: "description", content: "Browse IndiEats's Punjabi samosas, Indo-Chinese samosas, aloo tikki, sabudana tikki, and veg spring rolls with net weight, pack, and carton specs." },
      { property: "og:title", content: "Our Products — IndiEats" },
      { property: "og:description", content: "Retail and catering frozen Indian food catalogue from IndiEats: samosas, tikkis, and spring rolls with pack and carton specs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

const PRODUCT_IMAGES: Record<number, string> = {
  1: plateSamosa,
  2: samosaPlatter,
  3: plateSamosa,
  5: samosaPlatter,
  6: plateSamosa,
  7: samosaPlatter,
  8: alooTikkiAsset.url,
  9: sabudanaTikkiAsset.url,
  10: springRollsAsset.url,
};

const CATEGORY_IMAGES: Record<ProductCategory, string> = {
  "Samosa Range": plateSamosa,
  "Tikki & Kebab Range": alooTikkiAsset.url,
  "Spring Rolls": springRollsAsset.url,
  "Parantha Range": samosaPlatter,
  Naan: samosaPlatter,
  "Cut Vegetables": samosaPlatter,
};

function productImage(item: ProductItem) {
  return PRODUCT_IMAGES[item.sno] ?? CATEGORY_IMAGES[item.category];
}

function ProductsPage() {
  const [selected, setSelected] = useState<ProductCategory | "All">("All");

  const filtered =
    selected === "All"
      ? OUR_PRODUCTS
      : OUR_PRODUCTS.filter((item) => item.category === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Our Products
        </h1>
        <p className="mt-3 text-muted-foreground">
          The IndiEats lines we pack today—samosas, tikkis, and spring rolls in retail mono cartons and catering cartons.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(["All", ...OUR_PRODUCT_CATEGORIES] as const).map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <article
            key={`${item.category}-${item.sno}-${idx}`}
            tabIndex={0}
            style={{ animationDelay: `${Math.min(idx, 8) * 45}ms` }}
            className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-border bg-card animate-fade-up transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:-translate-y-1 focus-visible:border-primary/60 focus-visible:shadow-lg focus-visible:outline-none"
          >
            {/* Default state: the dish photo fills the card */}
            <img
              src={productImage(item)}
              alt={item.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 group-focus-visible:scale-110"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0"
            />

            {/* Always-visible cue, no product text */}
            <div className="relative z-20 flex items-start justify-end p-4 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-transform duration-300 group-hover:rotate-45 group-focus-visible:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            {/* Hover / focus state: the written details rise over the photo */}
            <div className="pointer-events-none absolute inset-0 z-10 flex translate-y-6 flex-col justify-between bg-card/95 p-5 opacity-0 backdrop-blur-[2px] transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary">
                  <span>{item.category}</span>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-accent-foreground">
                    {item.packagingFor}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-foreground">
                  {item.name}
                </h2>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-4 text-xs">
                <div>
                  <dt className="text-muted-foreground">Net Weight</dt>
                  <dd className="font-semibold text-foreground">{item.netWeight}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Pack Weight</dt>
                  <dd className="font-semibold text-foreground">{item.packWeight}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Pcs / Pack</dt>
                  <dd className="font-semibold text-foreground">{item.pcsPerPack}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Packs / Carton</dt>
                  <dd className="font-semibold text-foreground">{item.packsPerCarton}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Secondary Packing</dt>
                  <dd className="font-semibold text-foreground">{item.secondaryPacking}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-surface-warm p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Need Wholesale or Catering Pricing?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Get carton pricing, MOQ details, and export-ready packaging specs from our team.
          </p>
        </div>
        <Link
          to="/contact"
          className="mt-4 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground sm:mt-0"
        >
          Enquire Now
        </Link>
      </div>
    </div>
  );
}
