import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock3, ListVideo, MoreVertical, Play, Users, X } from "lucide-react";
import heroVideoAsset from "@/assets/indieats-hero-motion.mp4.asset.json";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import plateNaan from "@/assets/plate-naan.jpg";
import heroFeast from "@/assets/hero-feast.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import plateSamosa from "@/assets/plate-samosa.jpg";
import { Reveal } from "@/components/Reveal";

interface RecipeVideo {
  id: string;
  title: string;
  channel: string;
  category: string;
  videoLength: string;
  duration: string;
  servings: string;
  image: string;
  imageAlt: string;
  videoUrl: string;
}

const RECIPE_VIDEOS: RecipeVideo[] = [
  {
    id: "samosa-chaat",
    title: "Street-Style Punjabi Samosa Chaat",
    channel: "IndiEats Kitchen",
    category: "Street Food",
    videoLength: "2:15",
    duration: "12 mins",
    servings: "4 plates",
    image: samosaPlatter,
    imageAlt: "Golden Punjabi samosas served with colourful chutneys",
    videoUrl: heroVideoAsset.url,
  },
  {
    id: "garlic-naan-flatbread",
    title: "Charred Garlic Naan Paneer Flatbread",
    channel: "IndiEats Kitchen",
    category: "Quick Bites",
    videoLength: "1:48",
    duration: "10 mins",
    servings: "2 servings",
    image: plateNaan,
    imageAlt: "Garlic naan prepared as a delicious paneer flatbread",
    videoUrl: heroVideoAsset.url,
  },
  {
    id: "aloo-tikki-bowl",
    title: "Crispy Aloo Tikki Chole Bowl",
    channel: "IndiEats Kitchen",
    category: "Comfort Bowl",
    videoLength: "2:34",
    duration: "15 mins",
    servings: "3 bowls",
    image: heroFeast,
    imageAlt: "A generous Indian feast with crispy snacks and chutneys",
    videoUrl: heroVideoAsset.url,
  },
  {
    id: "bhindi-paratha-thali",
    title: "Kurkuri Bhindi & Homestyle Paratha",
    channel: "IndiEats Kitchen",
    category: "Everyday Thali",
    videoLength: "2:05",
    duration: "15 mins",
    servings: "2 plates",
    image: breadsVeggies,
    imageAlt: "Homestyle Indian breads served with fresh cut vegetables",
    videoUrl: heroVideoAsset.url,
  },
  {
    id: "mini-samosa-platter",
    title: "Crispy Tea-Time Mini Samosa Platter",
    channel: "IndiEats Kitchen",
    category: "Party Snacks",
    videoLength: "1:52",
    duration: "8 mins",
    servings: "6 servings",
    image: plateSamosa,
    imageAlt: "Crisp golden samosas plated for tea-time snacks",
    videoUrl: heroVideoAsset.url,
  },
];

export function RecipeVideoSection() {
  const [selectedId, setSelectedId] = useState<string>(RECIPE_VIDEOS[0]?.id ?? "samosa-chaat");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeIndex = Math.max(
    0,
    RECIPE_VIDEOS.findIndex((item) => item.id === selectedId),
  );
  const activeRecipe = RECIPE_VIDEOS[activeIndex] ?? RECIPE_VIDEOS[0]!;

  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [openMenuId]);

  function selectVideo(recipe: RecipeVideo, autoPlay = false) {
    setSelectedId(recipe.id);
    setOpenMenuId(null);
    setIsPlaying(autoPlay);
    if (autoPlay) {
      requestAnimationFrame(() => {
        void videoRef.current?.play().catch(() => {});
      });
    }
  }

  function handleStartPlayback() {
    setIsPlaying(true);
    requestAnimationFrame(() => {
      void videoRef.current?.play().catch(() => {});
    });
  }

  return (
    <section className="bg-secondary py-16 lg:py-24" aria-labelledby="recipe-videos-title">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">From freezer to feast</p>
            <h2 id="recipe-videos-title" className="mt-2 font-display text-3xl font-black tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              Cook Along With IndiEats
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Quick recipe videos that turn your favourite IndiEats snacks and breads into memorable homemade meals.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {!playlistOpen && (
              <button
                type="button"
                onClick={() => setPlaylistOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-brand-navy-foreground transition-colors hover:bg-primary"
              >
                <ListVideo className="h-4 w-4" />
                Show Playlist ({RECIPE_VIDEOS.length})
              </button>
            )}
            <Link to="/recipes" className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-card px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-brand-navy transition-all hover:border-primary hover:text-primary">
              All Recipes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className={`mt-10 grid gap-5 ${playlistOpen ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]" : "grid-cols-1"}`}>
          {/* Left Section — Main Video Player (70%) */}
          <div className="min-w-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-ink-overlay shadow-lg">
              {isPlaying ? (
                <video
                  key={activeRecipe.id}
                  ref={videoRef}
                  src={activeRecipe.videoUrl}
                  poster={activeRecipe.image}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <button
                  type="button"
                  onClick={handleStartPlayback}
                  aria-label={`Play ${activeRecipe.title}`}
                  className="group relative block h-full w-full text-left"
                >
                  <img
                    src={activeRecipe.image}
                    alt={activeRecipe.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-overlay/75 via-ink-overlay/15 to-transparent" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="relative grid h-20 w-20 place-items-center rounded-full border border-on-dark/70 bg-primary text-primary-foreground shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <span className="absolute inset-0 rounded-full border border-on-dark/60 animate-pulse-ring" />
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                  </span>
                  <span className="absolute bottom-4 right-4 rounded bg-ink-overlay/85 px-2.5 py-1 text-xs font-semibold text-on-dark">
                    {activeRecipe.videoLength}
                  </span>
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {activeRecipe.category} · {activeRecipe.channel}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-brand-navy sm:text-2xl">
                  {activeRecipe.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5 text-primary" />
                    Prep {activeRecipe.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-chutney" />
                    Makes {activeRecipe.servings}
                  </span>
                </div>
              </div>
              <Link
                to="/recipes"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-card px-4 py-2 text-xs font-bold text-brand-navy shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Full Recipe
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Section — Up Next / Playlist (30%) */}
          {playlistOpen && (
            <aside
              aria-label="Up Next recipe playlist"
              className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-on-dark/10 bg-ink-overlay text-on-dark shadow-lg lg:max-h-[480px]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-on-dark/10 px-4 py-3.5">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-bold text-on-dark">
                    Up Next — IndiEats Recipes
                  </h3>
                  <p className="mt-0.5 text-xs text-on-dark-muted">
                    {activeIndex + 1} / {RECIPE_VIDEOS.length} videos · IndiEats Kitchen
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaylistOpen(false)}
                  aria-label="Close playlist"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-on-dark-muted transition-colors hover:bg-on-dark/10 hover:text-on-dark"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 divide-y divide-on-dark/5 overflow-y-auto p-2">
                {RECIPE_VIDEOS.map((recipe) => {
                  const isCurrent = recipe.id === activeRecipe.id;
                  return (
                    <div
                      key={recipe.id}
                      className={`group relative flex items-center gap-2.5 rounded-lg p-2 transition-colors ${
                        isCurrent ? "bg-on-dark/15" : "hover:bg-on-dark/8"
                      }`}
                    >
                      <span className="flex w-3 shrink-0 items-center justify-center text-primary">
                        {isCurrent && <Play className="h-3 w-3 fill-current" />}
                      </span>

                      <button
                        type="button"
                        onClick={() => selectVideo(recipe, true)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div className="relative h-[74px] w-[130px] shrink-0 overflow-hidden rounded-md bg-brand-navy/40 sm:h-[85px] sm:w-[150px] lg:h-[68px] lg:w-[120px] xl:h-[78px] xl:w-[138px]">
                          <img
                            src={recipe.image}
                            alt={recipe.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute bottom-1 right-1 rounded bg-ink-overlay/85 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-on-dark">
                            {recipe.videoLength}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-semibold leading-snug text-on-dark sm:text-sm">
                            {recipe.title}
                          </p>
                          <p className="mt-1 truncate text-[11px] text-on-dark-muted">
                            {recipe.channel}
                          </p>
                        </div>
                      </button>

                      <div className="relative shrink-0">
                        <button
                          type="button"
                          aria-label={`More actions for ${recipe.title}`}
                          aria-expanded={openMenuId === recipe.id}
                          onClick={(event) => {
                            event.stopPropagation();
                            setOpenMenuId(openMenuId === recipe.id ? null : recipe.id);
                          }}
                          className="grid h-7 w-7 place-items-center rounded-full text-on-dark-muted transition-colors hover:bg-on-dark/15 hover:text-on-dark"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {openMenuId === recipe.id && (
                          <div
                            role="menu"
                            onClick={(event) => event.stopPropagation()}
                            className="absolute right-0 top-8 z-20 w-40 rounded-lg border border-on-dark/15 bg-brand-navy p-1 text-xs text-on-dark shadow-xl"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => selectVideo(recipe, true)}
                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-on-dark/10"
                            >
                              <Play className="h-3.5 w-3.5" />
                              Play now
                            </button>
                            <Link
                              to="/recipes"
                              role="menuitem"
                              onClick={() => setOpenMenuId(null)}
                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-on-dark/10"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                              View full recipe
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          )}
        </div>
      </Reveal>
    </section>
  );
}
