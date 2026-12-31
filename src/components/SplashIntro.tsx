import { useEffect, useState } from "react";
import logoAsset from "@/assets/indieats-logo.jpeg";

interface SplashIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export function SplashIntro({ visible, onComplete }: SplashIntroProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) {
      setExiting(false);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", onKeyDown);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitTimer = window.setTimeout(() => setExiting(true), reducedMotion ? 200 : 2300);
    const doneTimer = window.setTimeout(() => onComplete(), reducedMotion ? 350 : 2750);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="IndiEats animated welcome"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6 transition-opacity duration-500 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4 flex items-center justify-center">
          <span className="pointer-events-none absolute inset-0 rounded-full border-2 border-primary/40 animate-pulse-ring" />
          <img
            src={logoAsset}
            alt="IndiEats — Taste that takes you home"
            className="h-44 w-44 rounded-3xl object-contain animate-logo-bounce sm:h-56 sm:w-56"
          />
          <span className="absolute -right-3 top-4 h-4 w-4 rounded-full bg-chutney animate-spice-orbit" />
          <span
            className="absolute -left-3 bottom-6 h-3.5 w-3.5 rounded-full bg-primary animate-spice-orbit"
            style={{ animationDelay: "0.6s" }}
          />
          <span
            className="absolute -top-2 left-8 h-3 w-3 rounded-full bg-brand-navy animate-spice-orbit"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-navy animate-letter-pop">
          Taste That Takes You Home
        </p>

        <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-full rounded-full bg-primary animate-progress-fill" />
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-8 text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
