import { Link } from "@tanstack/react-router";
import heroVideoAsset from "@/assets/indieats-hero-motion.mp4.asset.json";
import samosaPlatter from "@/assets/samosa-platter.jpg";

export function HeroShowcase() {
  return (
    <section className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-brand-navy">
      <video
        src={heroVideoAsset.url}
        poster={samosaPlatter}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink-overlay/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink-overlay/65 via-transparent to-ink-overlay/80"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-saffron animate-fade-up sm:text-sm">
          Authentic Indian Frozen Foods · Retail &amp; Catering
        </p>

        <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.94] tracking-tight text-on-dark drop-shadow-md animate-fade-up sm:text-7xl lg:text-8xl">
          <span className="block">IndiEats</span>
          <span className="block">Taste of Home</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-dark-muted animate-fade-up sm:text-lg">
          Hand-folded Punjabi samosas, crispy aloo tikkis, flaky homestyle parathas, tandoori naan, and farm-fresh cut vegetables.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 animate-fade-up">
          <Link
            to="/products"
            className="rounded-full bg-primary px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground shadow-lg transition-transform hover:scale-105"
          >
            Explore Products
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-on-dark/55 bg-ink-overlay/35 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-on-dark backdrop-blur-sm transition-colors hover:bg-on-dark/15"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.26em] text-on-dark-muted/80"
      >
        Scroll to Explore
      </span>
    </section>
  );
}