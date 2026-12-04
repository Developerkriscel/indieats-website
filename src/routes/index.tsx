import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "@/components/HeroShowcase";
import { SignatureRanges } from "@/components/SignatureRanges";
import { SocialVideoCards } from "@/components/SocialVideoCards";
import { BringIndiaHome } from "@/components/BringIndiaHome";
import { RecipeVideoStrip } from "@/components/RecipeVideoStrip";
import { FaqSection } from "@/components/FaqSection";
import { CertificationSection } from "@/components/CertificationSection";
import { LocationSection } from "@/components/LocationSection";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import { Reveal } from "@/components/Reveal";
import { RECIPES } from "@/data/indiato";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IndiEats — Authentic Indian Frozen Samosas, Breads & Cut Vegetables" },
      { name: "description", content: "Explore IndiEats's complete range of Punjabi samosas, aloo tikkis, spring rolls, flaky parathas, naan, and farm-fresh cut vegetables." },
      { property: "og:title", content: "IndiEats — Authentic Indian Frozen Foods" },
      { property: "og:description", content: "Hand-folded samosas, homestyle parathas, tandoori naan, and IQF cut vegetables for retail and catering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <HeroShowcase />

      <SignatureRanges />

      <SocialVideoCards />

      <section className="bg-surface-warm py-16 lg:py-24">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <img
            src={samosaPlatter}
            alt="Crispy IndiEats Punjabi samosas and aloo tikki with mint and sweet chilli chutney"
            loading="lazy"
            width={1024}
            height={768}
            className="w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              What We Do: From Spice Mill to Freezer Aisle
            </h2>
            <p className="mt-4 text-muted-foreground">
              We prepare authentic Indian snacks, breads, and cut vegetables at peak freshness, then flash-freeze them into printed mono cartons, retail pouches, family packs, and bulk catering cartons.
            </p>
            <Link
              to="/what-we-do"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Discover Our Process
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <BringIndiaHome />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              From Our Cookbook to Your Table
            </h2>
            <p className="mt-3 text-muted-foreground">
              Turn IndiEats frozen staples into restaurant-worthy meals in under 15 minutes.
            </p>
            <div className="mt-6 space-y-4">
              {RECIPES.slice(0, 3).map((recipe) => (
                <div key={recipe.id} className="border-b border-border pb-4 last:border-b-0">
                  <p className="font-display text-lg font-bold text-foreground">{recipe.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {recipe.prepTime} · Uses {recipe.productUsed}
                  </p>
                </div>
              ))}
            </div>
            <Link to="/recipes" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
              Browse all recipes →
            </Link>
          </div>
          <img
            src={breadsVeggies}
            alt="IndiEats flaky homestyle parathas, garlic naan, and fresh cut okra and green peas"
            loading="lazy"
            width={1024}
            height={768}
            className="w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        </Reveal>
      </section>

      <RecipeVideoStrip />

      <CertificationSection />

      <LocationSection />

      <FaqSection />
    </div>
  );
}
