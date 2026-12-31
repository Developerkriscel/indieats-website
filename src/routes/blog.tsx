import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Clock, X } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/indiato";
import { Reveal } from "@/components/Reveal";
import heroFeast from "@/assets/hero-feast.jpg";
import plateSamosa from "@/assets/plate-samosa.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import ingSpices from "@/assets/ing-spices.jpg";
import springRollsAsset from "@/assets/spring-rolls.jpg";
import alooTikkiAsset from "@/assets/aloo-tikki.jpg";

const POST_IMAGES: Record<string, string> = {
  "iqf-freshness": plateSamosa,
  "catering-scale": heroFeast,
  "indo-chinese-fusion": springRollsAsset,
  "chutney-pairing": ingSpices,
  "air-fryer-crisp": alooTikkiAsset,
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
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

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
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-overlay/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article preview"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-overlay/70 text-on-dark transition-colors hover:bg-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={POST_IMAGES[activePost.id] ?? plateSamosa}
              alt={activePost.title}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {activePost.category} · {activePost.date} · {activePost.readTime}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                {activePost.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {activePost.excerpt}
              </p>
              <p className="mt-4 border-t border-border pt-4 text-xs text-muted-foreground">
                Full article coming soon.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
