import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import dropAsset from "@/assets/water-drop-blue.jpg.asset.json";
import { AmaniqLogo } from "@/components/amaniq/AmaniqLogo";
import { MeshLettering } from "@/components/amaniq/MeshLettering";
import { ShimmerButton } from "@/components/amaniq/ShimmerButton";
import { SolutionShowcase } from "@/components/amaniq/SolutionShowcase";
import { ContactSection } from "@/components/amaniq/ContactSection";
import { Reveal } from "@/components/amaniq/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap" },
    ],
    meta: [
    { title: "AMANIQ — Prévention intelligente des risques industriels" },
    { name: "description", content: "AMANIQ : contrôle EPI, signalement des risques et pilotage HSE sur tablette de zone." },
    { property: "og:title", content: "AMANIQ — Prévention intelligente des risques industriels" },
    { property: "og:description", content: "Contrôle EPI, signalement des risques et pilotage HSE avec AMANIQ." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Landing,
});

/** Lien des boutons « Voir la démo » : la borne tactile. Mets "#solution" pour rester sur la page. */
const DEMO_HREF = "/kiosk";

const fiche = [
  { n: "01", title: "Notre cible", text: "Les opérateurs et techniciens des ateliers SOTHERMA (embouteillage, maintenance, logistique) : environ 300 personnes exposées chaque jour." },
  { n: "02", title: "La cause racine", text: "Un circuit de signalement lent et opaque : la sécurité reste portée par le HSE, pas par les équipes." },
  { n: "03", title: "Ce qui existe", text: "Registre papier, réunion mensuelle, contrôle EPI ponctuel, formation annuelle : peu de suivi, peu de données." },
  { n: "04", title: "Notre pari", text: "Une borne tactile utilisée en moins de 30 s, une détection EPI qui réduit les non-conformités de 30 %." },
];

function Landing() {
  return (
    <main className="amaniq-landing bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        <a href="#accueil" aria-label="AMANIQ, accueil" className="flex items-center gap-2.5"><AmaniqLogo className="h-10 w-9" /><span className="font-display text-xl font-bold">AMANIQ</span></a>
        <ShimmerButton href={DEMO_HREF} className="h-10 px-5 text-xs">Voir la démo <ArrowRight className="size-4" /></ShimmerButton>
      </header>

      <section id="accueil" className="hero-water relative isolate flex min-h-screen items-center overflow-hidden">
        <img src={dropAsset.url} alt="" fetchPriority="high" className="hero-bg" />
        <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-7xl px-6 pt-24 md:px-12">
          <p className="section-kicker hero-in">Prévention industrielle</p>
          <div className="hero-in" style={{ animationDelay: "120ms" }}><MeshLettering text="AMANIQ" /></div>
          <p className="hero-in mt-2 max-w-2xl font-display text-xl font-semibold leading-snug md:text-3xl" style={{ animationDelay: "240ms" }}>Solution intelligente pour la prévention des risques industriels.</p>
          <p className="hero-in mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground" style={{ animationDelay: "320ms" }}>Contrôle EPI, signalement des risques et pilotage HSE sur une tablette de zone.</p>
          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "420ms" }}>
            <ShimmerButton href={DEMO_HREF} className="h-12 px-7 text-sm">Voir la démo <ArrowRight className="size-4" /></ShimmerButton>
            <a href="#contact" className="ghost-button h-12 px-7 text-sm">Nous contacter</a>
          </div>
        </div>
      </section>

      <SolutionShowcase />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal><p className="section-kicker">La fiche AMANIQ</p><h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold md:text-5xl">Un risque ou un écart EPI ne doit plus rester sans réponse.</h2></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fiche.map((f, i) => (
              <Reveal key={f.n} delay={i * 110}>
                <article className="fiche-card h-full"><span className="text-xs font-semibold text-primary">{f.n}</span><h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12">
        <Reveal className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.3fr]">
          <h2 className="font-display text-3xl font-semibold">Chaque entrée en zone est un moment de prévention.</h2>
          <ol className="grid gap-6 sm:grid-cols-3">{["Je m’identifie", "Mon équipement est contrôlé", "J’entre ou je corrige"].map((step, i) => <li key={step} className="step-item"><span className="text-xs font-semibold text-primary">0{i + 1}</span><p className="mt-4 text-base font-medium">{step}</p></li>)}</ol>
        </Reveal>
      </section>

      <ContactSection />

      <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center md:px-12">
        <div className="flex items-center gap-4"><ShieldCheck className="size-9 shrink-0 text-primary" /><h2 className="font-display text-2xl font-semibold">La sécurité commence ici.</h2></div>
        <ShimmerButton href={DEMO_HREF} className="h-12 px-7 text-sm">Voir la démo <ArrowRight className="size-4" /></ShimmerButton>
      </section>
      <footer className="border-t border-border px-6 py-6"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground"><span className="font-display font-semibold text-foreground">AMANIQ</span><span>Prototype de démonstration, données fictives.</span></div></footer>
    </main>
  );
}
