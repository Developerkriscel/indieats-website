import type { CSSProperties } from "react";
import { Snowflake } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import logoAsset from "@/assets/indieats-logo.jpeg.asset.json";
import potato from "@/assets/ing-potato.jpg";
import peas from "@/assets/ing-peas.jpg";
import spices from "@/assets/ing-spices.jpg";
import flour from "@/assets/ing-flour.jpg";
import samosa from "@/assets/plate-samosa.jpg";
import naan from "@/assets/plate-naan.jpg";

const HIGHLIGHTS = [
  "Authentic Indian Flavours",
  "IQF Flash-Frozen Freshness",
  "32+ Retail & Catering SKUs",
  "Hand-Folded Samosas & Breads",
  "Hygienic Mono Carton Packing",
  "Reliable Wholesale & Bulk Supply",
];

interface FloatingIngredient {
  src: string;
  label: string;
  x: string;
  y: string;
  rotate: string;
  delay: string;
  duration: string;
  size: string;
}

const FLOATING_INGREDIENTS: FloatingIngredient[] = [
  { src: samosa, label: "Samosa", x: "-22vw", y: "-180px", rotate: "-24deg", delay: "-1.2s", duration: "7s", size: "h-14 w-14 sm:h-20 sm:w-20" },
  { src: potato, label: "Potato", x: "-14vw", y: "-220px", rotate: "18deg", delay: "-4.8s", duration: "7.6s", size: "h-12 w-12 sm:h-16 sm:w-16" },
  { src: peas, label: "Green peas", x: "-5vw", y: "-195px", rotate: "-16deg", delay: "-2.6s", duration: "6.8s", size: "h-12 w-12 sm:h-14 sm:w-14" },
  { src: naan, label: "Naan", x: "6vw", y: "-225px", rotate: "22deg", delay: "-5.4s", duration: "7.4s", size: "h-16 w-16 sm:h-24 sm:w-24" },
  { src: spices, label: "Whole spices", x: "14vw", y: "-175px", rotate: "-30deg", delay: "-3.1s", duration: "6.6s", size: "h-12 w-12 sm:h-16 sm:w-16" },
  { src: flour, label: "Wheat flour", x: "22vw", y: "-195px", rotate: "20deg", delay: "-0.4s", duration: "7.2s", size: "h-14 w-14 sm:h-20 sm:w-20" },
  { src: potato, label: "Potato", x: "-25vw", y: "-80px", rotate: "32deg", delay: "-6.1s", duration: "8s", size: "h-10 w-10 sm:h-14 sm:w-14" },
  { src: peas, label: "Green peas", x: "25vw", y: "-70px", rotate: "-18deg", delay: "-2.2s", duration: "7.8s", size: "h-10 w-10 sm:h-14 sm:w-14" },
];

const SPICE_DOTS = [
  ["18%", "22%", "bg-saffron", "-1s"], ["27%", "58%", "bg-primary", "-3s"],
  ["35%", "18%", "bg-chutney", "-2s"], ["43%", "36%", "bg-saffron", "-5s"],
  ["57%", "20%", "bg-primary", "-4s"], ["66%", "48%", "bg-chutney", "-1.5s"],
  ["74%", "24%", "bg-saffron", "-3.5s"], ["82%", "60%", "bg-primary", "-2.5s"],
  ["12%", "68%", "bg-chutney", "-4.5s"], ["89%", "34%", "bg-saffron", "-0.5s"],
] as const;

const ICE_CRYSTALS = [
  ["23%", "34%", "-2s"], ["32%", "72%", "-4s"], ["48%", "16%", "-1s"],
  ["63%", "68%", "-3s"], ["77%", "40%", "-5s"], ["86%", "72%", "-2.5s"],
] as const;

type IngredientStyle = CSSProperties & {
  "--drift-x": string;
  "--drift-y": string;
  "--ingredient-rotate": string;
};

export function BringIndiaHome() {
  return (
    <section className="relative overflow-hidden bg-surface-warm py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-black uppercase tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Bring India Into Your Home
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px w-10 bg-primary/40" />
            <span className="h-2 w-2 rounded-full bg-saffron" />
            <span className="h-px w-10 bg-primary/40" />
            <span className="h-2 w-2 rounded-full bg-primary" />
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div
            className="relative mx-auto mt-10 h-[290px] max-w-5xl overflow-hidden rounded-[30px] bg-brand-navy shadow-xl sm:h-[330px]"
            role="img"
            aria-label="An IndiEats frozen-food carton with floating ingredients, spices, and ice crystals"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5 text-on-dark sm:p-7">
              <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] sm:text-xs">
                <Snowflake className="h-4 w-4 text-saffron sm:h-5 sm:w-5" />
                IQF Freshness
              </span>
              <span className="rounded-full border border-on-dark/20 bg-on-dark/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm sm:text-[10px]">
                Frozen with care
              </span>
            </div>

            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/20 blur-3xl sm:h-64 sm:w-64" />

            {SPICE_DOTS.map(([left, top, color, delay], index) => (
              <span
                aria-hidden="true"
                key={`${left}-${top}`}
                className={`spice-particle absolute z-10 h-1.5 w-1.5 rounded-full ${color}`}
                style={{ left, top, animationDelay: delay, animationDuration: `${3.5 + (index % 3)}s` }}
              />
            ))}

            {ICE_CRYSTALS.map(([left, top, delay], index) => (
              <span
                aria-hidden="true"
                key={`${left}-${top}`}
                className="ice-crystal absolute z-10 h-4 w-4 rounded-[4px] border border-on-dark/50 bg-on-dark/15 backdrop-blur-sm sm:h-5 sm:w-5"
                style={{ left, top, animationDelay: delay, transform: `rotate(${index * 17}deg)` }}
              />
            ))}

            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[245px] sm:h-[270px]">
              {FLOATING_INGREDIENTS.map((item, index) => (
                <span
                  key={`${item.label}-${index}`}
                  className={`ingredient-piece animate-ingredient-burst absolute bottom-[62px] left-1/2 z-10 block overflow-hidden rounded-full border-2 border-on-dark/80 bg-card shadow-lg ${item.size}`}
                  style={{
                    "--drift-x": item.x,
                    "--drift-y": item.y,
                    "--ingredient-rotate": item.rotate,
                    animationDelay: item.delay,
                    animationDuration: item.duration,
                  } as IngredientStyle}
                >
                  <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </span>
              ))}

              <div className="animate-carton-bob absolute bottom-3 left-1/2 z-[5] h-36 w-52 sm:bottom-4 sm:h-40 sm:w-64">
                <div className="absolute bottom-[82px] left-1 h-16 w-[104px] origin-bottom-right -rotate-[20deg] rounded-t-md border border-brand-navy/20 bg-secondary shadow-md sm:bottom-[94px] sm:w-[128px]" />
                <div className="absolute bottom-[82px] right-1 h-16 w-[104px] origin-bottom-left rotate-[20deg] rounded-t-md border border-brand-navy/20 bg-secondary shadow-md sm:bottom-[94px] sm:w-[128px]" />
                <div className="absolute inset-x-0 bottom-0 rounded-b-xl border border-brand-navy/20 bg-card px-4 pb-3 pt-3 text-center shadow-2xl sm:px-5 sm:pb-4">
                  <img src={logoAsset.url} alt="" className="mx-auto h-9 w-auto object-contain sm:h-11" />
                  <p className="mt-0.5 text-[8px] font-black uppercase tracking-[0.32em] text-brand-navy sm:text-[10px]">Frozen Foods</p>
                  <div className="mx-auto mt-2 h-1 w-full rounded-full bg-primary" />
                  <p className="mt-2 text-[7px] font-semibold text-brand-navy sm:text-[9px]">Samosa · Paratha · Naan · Vegetables</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((label, idx) => (
            <Reveal key={label} delayMs={idx * 75}>
              <div className="group flex items-center gap-4 rounded-2xl border border-border/80 bg-card px-6 py-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-md">
                <span className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary/40 animate-pulse-ring" />
                  <span className="relative h-3 w-3 rounded-full bg-primary transition-transform duration-300 group-hover:scale-125" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-navy sm:text-sm">
                  {label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
