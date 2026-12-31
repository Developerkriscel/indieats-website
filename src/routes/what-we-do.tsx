import { createFileRoute } from "@tanstack/react-router";
import breadsVeggies from "@/assets/breads-veggies.jpg";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do — IndiEats" },
      { name: "description", content: "Discover IndiEats's IQF freezing, retail mono-carton and pouch packaging, and bulk catering supply capabilities." },
      { property: "og:title", content: "What We Do — IndiEats" },
      { property: "og:description", content: "From farm-fresh vegetable cutting to retail and catering frozen Indian food production." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhatWeDoPage,
});

const PILLARS = [
  {
    title: "Hand-Crafted Frozen Snacks",
    body: "We produce Punjabi Samosas, Indo-Chinese Chilli Noodles & Chilli Paneer Samosas, Hyderabadi Onion Patti Samosas, Aloo Tikki, Sabudana Tikki, and Veg Spring Rolls—paired with portioned chutneys and sweet chilli dips.",
  },
  {
    title: "Traditional Indian Breads",
    body: "Our Parantha and Naan lines deliver flaky Aloo Pyaz, Mix Veg, Paneer, and Homestyle Parathas alongside Plain, Garlic, and Chilli & Coriander Naan in retail, value, family, and bulk packs.",
  },
  {
    title: "IQF Cut Vegetables",
    body: "Twelve regional favourites—from Cut Okra, Karela Round Rings, and Drumsticks to Surati Papdi Lilva, Green Jackfruit, Palak Cubes, and Methi Cubes—washed, cut, and frozen at peak harvest.",
  },
  {
    title: "Retail, Family & Catering Supply",
    body: "Flexible packaging formats including printed mono cartons, printed pouches, family combo packs, and 25-piece catering cartons engineered for cold-chain distribution.",
  },
];

function WhatWeDoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          What We Do
        </h1>
        <p className="mt-3 text-muted-foreground">
          End-to-end culinary preparation, flash-freezing, and export-ready packaging for retail and foodservice partners.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PILLARS.map((pillar) => (
          <section key={pillar.title} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl font-bold text-foreground">{pillar.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl">
        <img
          src={breadsVeggies}
          alt="IndiEats parathas, garlic naan, and freshly cut Indian vegetables"
          loading="lazy"
          width={1024}
          height={768}
          className="h-80 w-full object-cover sm:h-96"
        />
      </div>
    </div>
  );
}
