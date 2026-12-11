import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, ArrowRight, Camera, ChartNoAxesCombined, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import workerAsset from "@/assets/factory-worker.jpg.asset.json";
import riskAsset from "@/assets/risk-inspection.jpg.asset.json";
import hseAsset from "@/assets/hse-team.jpg.asset.json";

const solutions = [
  { image: workerAsset.url, alt: "Travailleur équipé d’un casque et d’un gilet de sécurité", credit: "ThisIsEngineering", source: "https://www.pexels.com/photo/factory-worker-in-a-safety-helmet-19895881/", icon: Camera, title: "Contrôle EPI", label: "L’équipement, avant l’entrée.", description: "À l’entrée de la zone, la borne accompagne le contrôle du casque, du gilet et des chaussures de sécurité.", points: ["Casque de protection", "Gilet de sécurité", "Chaussures adaptées"], status: "Équipements de protection" },
  { image: riskAsset.url, alt: "Ingénieur inspectant une usine avec une tablette", credit: "Sergey Sergeev", source: "https://www.pexels.com/photo/engineer-in-industrial-factory-using-tablet-32845694/", icon: AlertTriangle, title: "Signalement des risques", label: "Un danger ne doit pas rester invisible.", description: "L’ouvrier sélectionne le type de danger et sa gravité. Le signalement rejoint le suivi de la zone.", points: ["Type de risque", "Niveau de gravité", "Zone concernée"], status: "Observation de la zone" },
  { image: hseAsset.url, alt: "Équipe d’ingénieurs réunie autour d’une tablette dans une usine", credit: "Sergey Sergeev", source: "https://www.pexels.com/photo/industrial-engineers-collaborating-in-factory-32845690/", icon: ChartNoAxesCombined, title: "Pilotage HSE", label: "Une vision claire de chaque zone.", description: "Le responsable retrouve les alertes et les contrôles pour organiser les actions de prévention.", points: ["Suivi des alertes", "Contrôles par zone", "Actions de prévention"], status: "Suivi de la prévention" },
];

export function SolutionShowcase() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    solutions.forEach((solution) => { const image = new Image(); image.src = solution.image; });
  }, []);
  const selected = solutions[active];
  if (!selected) return null;
  return (
    <section id="solution" className="solution-section px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="section-kicker">Notre solution</p><h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight md:text-4xl">La prévention prend<br className="hidden md:block" /> une nouvelle dimension.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Une tablette de zone. Trois regards complémentaires sur la sécurité au travail.</p>
        </div>
        <div role="tablist" aria-label="Notre solution" className="solution-tabs mb-8 flex flex-wrap gap-2 border-b border-border pb-4">
          {solutions.map((item, index) => <Button key={item.title} role="tab" id={`solution-tab-${index}`} aria-selected={index === active} aria-controls="solution-panel" variant="ghost" onClick={() => setActive(index)} className={`relative isolate h-11 gap-2 px-4 ${index === active ? "text-primary-foreground hover:text-primary-foreground" : ""}`}>
            {index === active && <motion.span aria-hidden layoutId="solution-active-tab" className="absolute inset-0 -z-10 rounded-md bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32, duration: reduced ? 0 : 0.4 }} />}
            <item.icon className="size-4" />{item.title}</Button>)}
        </div>
        <div id="solution-panel" role="tabpanel" aria-labelledby={`solution-tab-${active}`} className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="solution-photo relative overflow-hidden rounded-lg bg-secondary">
            <AnimatePresence initial={false}>
              <motion.img key={active} src={selected.image} alt={selected.alt} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: reduced ? 1 : 0, scale: reduced ? 1 : 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }} />
            </AnimatePresence>
            <div className="photo-caption absolute inset-x-0 bottom-0 z-10 px-5 py-4">
              <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.15 }} className="flex items-center gap-3"><ShieldCheck className="size-5 shrink-0" /><span className="text-sm font-medium">{selected.status}</span><span className="ml-auto text-xs tabular-nums">0{active + 1} / 03</span></motion.div>
              <a href={selected.source} target="_blank" rel="noreferrer" className="mt-2 block text-[10px] opacity-75">Photo : {selected.credit} / Pexels</a>
            </div>
          </div>
          <motion.div key={active} initial={reduced ? false : { opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : 0.45 }}>
            <selected.icon className="mb-5 size-7 text-primary" />
            <h3 className="font-display text-2xl font-semibold md:text-3xl">{selected.label}</h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{selected.description}</p>
            <ul className="my-7 space-y-3">{selected.points.map((point, index) => <motion.li key={point} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.12 + index * 0.08 }} className="flex items-center gap-3 text-sm"><Check className="size-4 text-primary" />{point}</motion.li>)}</ul>
            <Button asChild variant="outline" className="h-11"><a href="/kiosk?demo=1">Explorer la démonstration <ArrowRight /></a></Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
