import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import logoAsset from "@/assets/logo-sotherma-safe.png.asset.json";
import { AmaniqHero } from "@/components/amaniq/AmaniqHero";
import { BottleIntro } from "@/components/amaniq/BottleIntro";
import { SolutionShowcase } from "@/components/amaniq/SolutionShowcase";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "AMANIQ — Prévention intelligente des risques industriels" },
    { name: "description", content: "AMANIQ accompagne la prévention industrielle : contrôle EPI, signalement des risques et pilotage HSE sur tablette de zone." },
    { property: "og:title", content: "AMANIQ — Prévention intelligente des risques industriels" },
    { property: "og:description", content: "Découvrez le contrôle EPI, le signalement des risques et le pilotage HSE avec AMANIQ." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Landing,
});

function Landing() {
  const [introComplete, setIntroComplete] = useState(false);
  const reducedMotion = useReducedMotion();
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  return (
    <>
      <BottleIntro onFinish={finishIntro} />
      <motion.main
        className="amaniq-landing bg-background text-foreground"
        initial={false}
        animate={{ opacity: introComplete || reducedMotion ? 1 : 0, y: introComplete || reducedMotion ? 0 : 8 }}
        transition={{ duration: reducedMotion ? 0 : 0.65, ease: "easeOut" }}
        style={{ pointerEvents: introComplete || reducedMotion ? "auto" : "none" }}
      >
      <header className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        <a href="#accueil" aria-label="AMANIQ, accueil" className="flex items-center gap-2.5"><img src={logoAsset.url} alt="" className="h-10 w-9 object-contain" /><span className="font-display text-xl font-bold">AMANIQ</span></a>
        <Button asChild className="header-demo h-10 px-4 text-xs"><a href="/kiosk">Voir la démo <ArrowRight /></a></Button>
      </header>
      <AmaniqHero />
      <SolutionShowcase />
      <section className="prevention-band px-6 py-14 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.3fr]">
          <div><p className="section-kicker">Sur le terrain</p><h2 className="mt-3 font-display text-3xl font-semibold">Chaque entrée en zone<br />est un moment de prévention.</h2></div>
          <ol className="grid gap-6 sm:grid-cols-3">{["Je m’identifie", "Mon équipement est contrôlé", "J’entre ou je corrige"].map((step, index) => <li key={step} className="border-t border-border pt-5"><span className="text-xs font-semibold text-primary">0{index + 1}</span><p className="mt-4 text-base font-medium leading-relaxed">{step}</p></li>)}</ol>
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center md:px-12"><div className="flex items-center gap-4"><ShieldCheck className="size-9 shrink-0 text-primary" /><h2 className="font-display text-2xl font-semibold">La sécurité commence ici.</h2></div><Button asChild className="h-11 px-6"><a href="/kiosk">Ouvrir la borne <ArrowRight /></a></Button></section>
      <footer className="border-t border-border px-6 py-6"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground"><span className="font-display font-semibold text-foreground">AMANIQ</span><span>Prototype de démonstration, données fictives.</span><a href="https://www.pexels.com/photo/factory-worker-in-a-safety-helmet-19895881/" target="_blank" rel="noreferrer">Photo : ThisIsEngineering / Pexels</a></div></footer>
      </motion.main>
    </>
  );
}
