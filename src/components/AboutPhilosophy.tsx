import { Reveal } from "@/components/Reveal";
import samosa3d from "@/assets/samosa-3d.png.asset.json";
import noodles3d from "@/assets/floating-noodles.png.asset.json";

const SPARKLES = [
  ["6%", "14%", "h-5 w-5", "-0.4s", "4.2s"],
  ["12%", "76%", "h-3.5 w-3.5", "-2.1s", "5.1s"],
  ["30%", "5%", "h-4 w-4", "-1.3s", "4.6s"],
  ["70%", "94%", "h-3 w-3", "-3.2s", "5.4s"],
  ["89%", "15%", "h-5 w-5", "-0.9s", "4.9s"],
  ["94%", "68%", "h-3.5 w-3.5", "-2.7s", "4.4s"],
] as const;

const BOKEH = [
  ["4%", "66%", "h-40 w-40 sm:h-56 sm:w-56", "-1.5s", "9s"],
  ["70%", "4%", "h-48 w-48 sm:h-72 sm:w-72", "-4s", "11s"],
  ["42%", "78%", "h-28 w-28 sm:h-40 sm:w-40", "-2.5s", "8s"],
] as const;

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z" />
    </svg>
  );
}

function SaffronThread({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 200"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      className={className}
    >
      <path d="M30 10 C10 34 50 50 30 74 C10 98 50 114 30 138 C10 162 50 178 30 194" />
      <path d="M30 10 C24 5 19 4 14 6" strokeWidth="5" />
    </svg>
  );
}

function LeafOutline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 64"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={className}
    >
      <path d="M24 3 C40 15 40 37 24 61 C8 37 8 15 24 3 Z" />
      <path d="M24 12 V52" />
    </svg>
  );
}

export function AboutPhilosophy() {
  return (
    <section id="about" className="scroll-mt-24 bg-surface-warm py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-saffron via-primary to-primary px-6 pt-16 pb-40 shadow-xl sm:px-12 sm:pt-20 sm:pb-24 lg:px-20 lg:pt-24 lg:pb-32">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-spice-deep/35 via-transparent to-on-dark/10"
            />

            {BOKEH.map(([left, top, size, delay, duration]) => (
              <span
                key={`${left}-${top}`}
                aria-hidden="true"
                className={`animate-bokeh-drift absolute rounded-full bg-on-dark/15 blur-2xl ${size}`}
                style={{ left, top, animationDelay: delay, animationDuration: duration }}
              />
            ))}

            {SPARKLES.map(([left, top, size, delay, duration]) => (
              <span
                key={`spark-${left}-${top}`}
                aria-hidden="true"
                className="animate-sparkle-twinkle absolute hidden text-gold/70 sm:block"
                style={{ left, top, animationDelay: delay, animationDuration: duration }}
              >
                <Sparkle className={size} />
              </span>
            ))}

            <div className="animate-samosa-float pointer-events-none absolute bottom-3 left-0 right-0 mx-auto h-28 w-28 sm:bottom-6 sm:left-auto sm:right-6 sm:mx-0 sm:h-44 sm:w-44 lg:bottom-8 lg:right-10 lg:h-56 lg:w-56">
              <span
                aria-hidden="true"
                className="animate-samosa-glow absolute inset-4 rounded-full bg-gold/40 blur-2xl"
              />
              <img
                src={samosa3d.url}
                alt="Golden-brown IndiEats samosa"
                className="relative h-full w-full object-contain drop-shadow-[0_22px_34px_rgba(70,25,0,0.5)]"
              />
            </div>
            <div aria-hidden="true" className="animate-noodles-float pointer-events-none absolute bottom-3 left-4 h-24 w-24 sm:bottom-6 sm:left-6 sm:h-36 sm:w-36 lg:bottom-8 lg:left-8 lg:h-44 lg:w-44">
              <img src={noodles3d.url} alt="" className="h-full w-full object-contain" />
            </div>
            <SaffronThread className="animate-thread-drift absolute -right-2 top-16 hidden h-40 w-14 text-gold/60 lg:block" />
            <span
              aria-hidden="true"
              className="animate-leaf-sway absolute left-6 top-1/2 hidden h-8 w-5 -rotate-12 rounded-full bg-gold/30 blur-[1px] sm:block"
            />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-on-dark/25 bg-brand-navy/20 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.32em] text-on-dark backdrop-blur-sm sm:text-xs">
                <Sparkle className="h-3 w-3 text-gold" />
                Our Philosophy
              </span>

              <h2 className="mt-6 font-display text-4xl font-black uppercase leading-[1.06] tracking-tight text-on-dark sm:text-5xl lg:text-6xl">
                Quality Over
                <br className="hidden sm:block" /> <span className="gold-shimmer">Everything</span>
              </h2>

              <div className="mt-8 space-y-5 text-sm leading-relaxed text-on-dark/90 sm:text-base lg:text-lg">
                <p>
                  At <span className="font-bold text-on-dark">IndiEats</span>, we have one clear
                  philosophy —{" "}
                  <span className="font-bold text-on-dark">no compromise on quality</span>. While the
                  frozen-food market is often priced to the last rupee, we believe families,
                  grocers, and catering kitchens deserve better.
                </p>
                <p>
                  Our goal is to shift that mindset by offering samosas, tikkis, parathas, naan, and
                  farm-fresh cut vegetables that deliver both{" "}
                  <span className="font-semibold text-gold">value and superior quality</span> — whole
                  spices, hand-folded care, and IQF flash-freezing in every batch.
                </p>
                <p>
                  We believe the real difference is experienced, not just explained. Once you taste
                  IndiEats, you will quickly realise what you have been missing —{" "}
                  <span className="font-semibold text-gold">
                    better taste, better quality, and more consistency
                  </span>
                  , straight from the freezer to your table.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-center gap-3 sm:gap-4">
                <span aria-hidden="true" className="hidden h-px w-16 bg-on-dark/30 sm:block" />
                <LeafOutline className="hidden h-5 w-4 text-gold sm:block" />
                <span className="whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.2em] text-gold sm:text-[11px] sm:tracking-[0.28em]">
                  Taste that takes you home
                </span>
                <LeafOutline className="hidden h-5 w-4 -scale-x-100 text-gold sm:block" />
                <span aria-hidden="true" className="hidden h-px w-16 bg-on-dark/30 sm:block" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
