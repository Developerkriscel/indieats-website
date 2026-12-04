import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/indiato";
import { Reveal } from "@/components/Reveal";
import heroFeast from "@/assets/hero-feast.jpg";
import plateSamosa from "@/assets/plate-samosa.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import ingSpices from "@/assets/ing-spices.jpg";
import springRollsAsset from "@/assets/spring-rolls.jpg.asset.json";
import alooTikkiAsset from "@/assets/aloo-tikki.jpg.asset.json";

const POST_IMAGES: Record<string, string> = {
  "iqf-freshness": plateSamosa,
  "catering-scale": heroFeast,
  "indo-chinese-fusion": springRollsAsset.url,
  "chutney-pairing": ingSpices,
  "air-fryer-crisp": alooTikkiAsset.url,
  "retail-shelf-planning": breadsVeggies,
};

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — IndiEats Culinary Journal" },
      { name: "description", content: "Stories, kitchen guides, and foodservice insights from the IndiEats team." },
      { property: "og:title", content: "Blog — IndiEats" },
      { property: "og:description", content: "Culinary stories, IQF freezing insights, and catering tips from IndiEats." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          IndiEats Blog
        </h1>
        <p className="mt-3 text-muted-foreground">
          Kitchen notes, product spotlights, and tips for getting the best crunch and flavour from frozen Indian foods.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post, i) => (
          <Reveal key={post.id} delayMs={i * 90} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={POST_IMAGES[post.id] ?? plateSamosa}
                  alt={post.title}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {post.date} · {post.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
