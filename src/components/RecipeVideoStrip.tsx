import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Play, X } from "lucide-react";
import heroVideoAsset from "@/assets/indieats-hero-motion.mp4.asset.json";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import plateNaan from "@/assets/plate-naan.jpg";
import heroFeast from "@/assets/hero-feast.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import plateSamosa from "@/assets/plate-samosa.jpg";
import { Reveal } from "@/components/Reveal";

interface StripVideo {
  id: string;
  title: string;
  channel: string;
  category: string;
  videoLength: string;
  duration: string;
  image: string;
  imageAlt: string;
  videoUrl: string;
}

const STRIP_VIDEOS: StripVideo[] = [
  {
    id: "samosa-chaat",
    title: "Street-Style Punjabi Samosa Chaat",
    channel: "IndiEats Kitchen",
    category: "Street Food",
    videoLength: "2:15",
    duration: "12 mins",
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
    image: plateSamosa,
    imageAlt: "Crisp golden samosas plated for tea-time snacks",
    videoUrl: heroVideoAsset.url,
  },
];

// Start each card at its own point in the clip so the strip shows varied footage.
function seekTo(offset: number) {
  return (el: HTMLVideoElement | null) => {
    if (!el) return;
    const apply = () => {
      if (el.duration && el.duration > offset) {
        el.currentTime = offset;
      }
    };
    if (el.readyState >= 1) {
      apply();
    } else {
      el.addEventListener("loadedmetadata", apply, { once: true });
    }
  };
}

export function RecipeVideoStrip() {
  const [activeVideo, setActiveVideo] = useState<StripVideo | null>(null);

  // The row is rendered twice so the -50% marquee loop is seamless.
  const loopedVideos = [...STRIP_VIDEOS, ...STRIP_VIDEOS];

  return (
    <section
      className="relative overflow-hidden bg-brand-navy py-16 lg:py-20"
      aria-labelledby="recipe-strip-title"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-5 px-4 sm:px-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-saffron">
            From freezer to feast
          </p>
          <h2
            id="recipe-strip-title"
            className="mt-2 font-display text-3xl font-black tracking-tight text-on-dark sm:text-4xl lg:text-5xl"
          >
            Cook Along With IndiEats
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-dark-muted sm:text-base">
            Recipe clips that turn your favourite IndiEats snacks and breads into
            memorable homemade meals. Hover to pause the strip, tap a card to
            watch it full size.
          </p>
        </div>
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 rounded-full border border-on-dark/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-on-dark transition-colors hover:border-saffron hover:bg-saffron hover:text-saffron-foreground"
        >
          All Recipes
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>

      <div className="recipe-carousel relative mt-10 overflow-hidden">
        {/* edge fades so cards melt into the navy background */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-navy to-transparent sm:w-28"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-navy to-transparent sm:w-28"
        />

        <div className="recipe-marquee animate-recipe-marquee flex w-max gap-4 py-2 pr-4 sm:gap-6">
          {loopedVideos.map((video, index) => {
            const isClone = index >= STRIP_VIDEOS.length;
            return (
              <button
                key={`${video.id}-${index}`}
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-hidden={isClone ? true : undefined}
                tabIndex={isClone ? -1 : 0}
                aria-label={`Play ${video.title}`}
                className="group relative w-[260px] shrink-0 overflow-hidden rounded-2xl border border-on-dark/12 bg-ink-overlay text-left shadow-xl transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:w-[320px] lg:w-[360px]"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <video
                    src={video.videoUrl}
                    poster={video.image}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    ref={seekTo((index % STRIP_VIDEOS.length) * 1.1)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-overlay via-ink-overlay/55 to-transparent" />

                  <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
                    {video.category}
                  </span>

                  <span className="absolute bottom-3 right-3 rounded bg-ink-overlay/85 px-2 py-0.5 text-[11px] font-semibold text-on-dark">
                    {video.videoLength}
                  </span>

                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-on-dark/40 bg-primary/90 text-primary-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-focus-visible:scale-110 group-focus-visible:opacity-100">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>

                  <span className="absolute inset-x-3 bottom-3 block [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">
                    <span className="line-clamp-2 font-display text-base font-bold leading-snug text-on-dark sm:text-lg">
                      {video.title}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-[11px] text-on-dark-muted">
                      <Clock3 className="h-3 w-3 text-saffron" />
                      {video.duration} · {video.channel}
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-7xl px-4 text-xs text-on-dark-muted sm:px-6">
        Sample clips — send your own recipe videos and we will drop them into this strip.
      </p>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-overlay/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-brand-navy shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-overlay/70 text-on-dark transition-colors hover:bg-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <video
              src={activeVideo.videoUrl}
              poster={activeVideo.image}
              controls
              autoPlay
              loop
              playsInline
              className="aspect-video w-full bg-ink-overlay object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-saffron">
                  {activeVideo.category} · {activeVideo.channel}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-on-dark">
                  {activeVideo.title}
                </p>
              </div>
              <Link
                to="/recipes"
                onClick={() => setActiveVideo(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                Full Recipe
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
