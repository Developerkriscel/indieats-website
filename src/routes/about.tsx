import { createFileRoute, Link } from "@tanstack/react-router";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import { AboutPhilosophy } from "@/components/AboutPhilosophy";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — IndiEats" },
      { name: "description", content: "Learn how IndiEats brings authentic Indian street snacks, homestyle breads, and farm-fresh cut vegetables to kitchens everywhere." },
      { property: "og:title", content: "About Us — IndiEats" },
      { property: "og:description", content: "Our story, culinary standards, and commitment to authentic Indian frozen foods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            About IndiEats
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            IndiEats was founded with one simple belief: frozen Indian food should taste indistinguishable from a freshly cooked home kitchen. From hand-folded Punjabi samosas paired with vibrant chutneys to layered Aloo Pyaz Parathas, blistered Garlic Naan, and clean-cut seasonal vegetables, every recipe is built on whole spices and honest ingredients.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Today we serve retail grocery shelves, family freezers, and high-volume catering kitchens with consistent weight control, hygienic mono-carton and pouch packaging, and reliable carton-level supply.
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Explore Our Range
          </Link>
        </div>
        <img
          src={samosaPlatter}
          alt="IndiEats freshly cooked Punjabi samosas and aloo tikki"
          loading="lazy"
          width={1024}
          height={768}
          className="w-full rounded-2xl object-cover"
        />
      </div>
      </div>

      <AboutPhilosophy />
    </>
  );
}
