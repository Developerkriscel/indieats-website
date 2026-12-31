import { Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import heroVideoAsset from "@/assets/indieats-hero-motion.mp4";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import plateNaan from "@/assets/plate-naan.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import { Reveal } from "@/components/Reveal";

interface SocialVideoCard {
  id: string;
  title: string;
  platform: "Instagram" | "Facebook";
  handle: string;
  caption: string;
  poster: string;
  videoUrl: string;
  tintClass: string;
}

const SOCIAL_VIDEOS: SocialVideoCard[] = [
  {
    id: "samosa-reel",
    title: "SNACKS",
    platform: "Instagram",
    handle: "@indieats",
    caption: "Golden Punjabi samosas straight from the fryer with fresh mint chutney.",
    poster: samosaPlatter,
    videoUrl: heroVideoAsset,
    tintClass: "from-ink-overlay/30 via-primary/40 to-primary/85",
  },
  {
    id: "naan-reel",
    title: "BREADS",
    platform: "Facebook",
    handle: "IndiEats Official",
    caption: "Soft, blistered tandoori garlic naan ready on your table in minutes.",
    poster: plateNaan,
    videoUrl: heroVideoAsset,
    tintClass: "from-ink-overlay/25 via-saffron/35 to-saffron/85",
  },
  {
    id: "paratha-reel",
    title: "SAVOURY",
    platform: "Instagram",
    handle: "@indieats",
    caption: "Flaky homestyle parathas and crispy aloo tikki made for family dinners.",
    poster: breadsVeggies,
    videoUrl: heroVideoAsset,
    tintClass: "from-ink-overlay/30 via-brand-navy/45 to-brand-navy/90",
  },
];

export function SocialVideoCards() {
  const [activeVideo, setActiveVideo] = useState<SocialVideoCard | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Watch IndiEats on Social
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Kitchen reels and serving moments from our Instagram and Facebook.
            </p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Instagram · Facebook Reels
          </span>
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-3">
        {SOCIAL_VIDEOS.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 90}>
            <button
              type="button"
              onClick={() => setActiveVideo(item)}
              aria-label={`Play ${item.platform} video: ${item.title}`}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl text-left shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={item.poster}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-b ${item.tintClass} transition-opacity duration-300 group-hover:opacity-90`}
              />

              <span className="absolute left-5 top-5 rounded-full bg-ink-overlay/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-on-dark backdrop-blur-sm">
                {item.platform}
              </span>

              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <span className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-on-dark/60 bg-ink-overlay/35 text-on-dark backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
                <span className="font-display text-2xl font-black uppercase tracking-[0.22em] text-on-dark drop-shadow-sm sm:text-3xl">
                  {item.title}
                </span>
              </div>

              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-xs text-on-dark/90">
                <span className="font-medium">{item.handle}</span>
                <span className="font-semibold uppercase tracking-wider">Watch Reel →</span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-overlay/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-brand-navy shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-overlay/65 text-on-dark transition-colors hover:bg-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <video
              src={activeVideo.videoUrl}
              poster={activeVideo.poster}
              controls
              autoPlay
              loop
              playsInline
              className="aspect-video w-full bg-ink-overlay object-cover"
            />
            <div className="p-5 text-on-dark">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
                {activeVideo.platform} · {activeVideo.handle}
              </p>
              <p className="mt-1.5 text-sm text-on-dark-muted">{activeVideo.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
