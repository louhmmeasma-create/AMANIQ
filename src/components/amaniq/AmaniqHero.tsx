import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import workerAsset from "@/assets/factory-worker.jpg.asset.json";
import { ProjectTitle } from "./ProjectTitle";

/** Mets "/logo-amaniq.png" ici si tu ajoutes ton PNG dans public/. */
const LOGO_SRC: string | null = null;

export function AmaniqLogo({ className = "size-10" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  if (LOGO_SRC) return <img src={LOGO_SRC} alt="" className={`${className} object-contain`} />;
  const shield = "M50 4 L92 18 V58 C92 86 74 104 50 112 C26 104 8 86 8 58 V18 Z";
  const inner = "M50 14 L82 25 V57 C82 80 68 94 50 101 C32 94 18 80 18 57 V25 Z";
  return (
    <svg viewBox="0 0 100 116" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2463D3" />
          <stop offset="1" stopColor="#102B50" />
        </linearGradient>
        <linearGradient id={`${uid}-d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CD0EA" />
          <stop offset="1" stopColor="#2A8FC4" />
        </linearGradient>
        <clipPath id={`${uid}-c`}>
          <path d={inner} />
        </clipPath>
      </defs>
      <path d={shield} fill={`url(#${uid}-s)`} />
      <path d={inner} fill="#fff" />
      <path d="M50 26 C44 36 37 43 37 52 a13 13 0 0 0 26 0 C63 43 56 36 50 26 Z" fill={`url(#${uid}-d)`} />
      <g clipPath={`url(#${uid}-c)`}>
        <path d="M14 74 C26 58 40 60 50 70 C60 80 74 78 90 62 V110 H14 Z" fill="#3B8FD6" />
        <path d="M14 86 C28 74 42 78 52 86 C62 94 76 92 90 80 V110 H14 Z" fill="#1E5BB8" />
      </g>
    </svg>
  );
}

export function AmaniqHero() {
  return (
    <section id="accueil" className="water-hero relative isolate overflow-hidden">
      <img
        src={workerAsset.url}
        alt="Ouvrier d’usine portant un casque et un gilet de sécurité"
        className="water-hero-image absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.985 0.009 240 / 45%) 0%, oklch(0.985 0.009 240 / 12%) 28%, oklch(0.985 0.009 240 / 78%) 62%, oklch(0.985 0.009 240) 90%)",
        }}
      />
      <div className="hero-copy relative mx-auto w-full max-w-6xl px-6 md:px-12">
        <p className="section-kicker">Prévention industrielle</p>
        <ProjectTitle />
        <p className="mt-4 max-w-2xl font-display text-xl font-semibold leading-snug md:text-2xl">
          Solution intelligente pour la prévention des risques industriels.
        </p>
        <div aria-hidden="true" className="mt-6 h-px w-16 bg-primary/40" />
        <div className="mt-5 max-w-xl">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Contrôle EPI, signalement des risques et pilotage HSE sur une tablette de zone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="h-11 px-6">
              <a href="/kiosk?demo=1">
                Découvrir la solution <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-11 px-6">
              <a href="#solution">Notre solution</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
