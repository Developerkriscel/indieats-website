import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Us — IndiEats" },
      { name: "description", content: "Why retailers, caterers, and home cooks choose IndiEats for frozen Indian samosas, breads, and cut vegetables." },
      { property: "og:title", content: "Why Us — IndiEats" },
      { property: "og:description", content: "Authentic taste, chutney-paired cartons, zero-prep cut vegetables, and reliable carton supply." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhyUsPage,
});

const REASONS = [
  {
    title: "Complete Serving Experience",
    detail: "Our retail samosas, aloo tikkis, and spring rolls come paired with 30g–160g chutney or sweet chilli sachets inside every mono carton.",
  },
  {
    title: "Consistent Weight & Piece Counts",
    detail: "Standardized 25g, 30g, 40g, 70g, 80g, and 100g unit weights give restaurants and retailers predictable portion costs.",
  },
  {
    title: "Retail, Family & Catering Formats",
    detail: "Whether stocking 300g retail pouches, 1.2 Kg family paratha combos, or 25-piece catering packs, every format is carton-ready.",
  },
  {
    title: "Authentic Regional Selection",
    detail: "Beyond staples, we offer hard-to-prep regional vegetables like Surati Papdi Lilva, Val Papdi, Lotus Stem, Tindora, and Green Jackfruit.",
  },
];

function WhyUsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Why Choose IndiEats
        </h1>
        <p className="mt-3 text-muted-foreground">
          Built for uncompromising flavour, zero kitchen waste, and dependable cold-chain supply.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {REASONS.map((item, idx) => (
          <div key={item.title} className="rounded-2xl border border-border bg-card p-6">
            <p className="font-display text-3xl font-bold text-primary">0{idx + 1}</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link
          to="/contact"
          className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Partner With IndiEats
        </Link>
      </div>
    </div>
  );
}
