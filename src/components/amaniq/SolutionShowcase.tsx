import { useState } from "react";
import { AlertTriangle, ArrowRight, Camera, ChartNoAxesCombined, Check, ShieldCheck } from "lucide-react";
import workerAsset from "@/assets/factory-worker.jpg.asset.json";
import riskAsset from "@/assets/risk-inspection.jpg.asset.json";
import hseAsset from "@/assets/hse-team.jpg.asset.json";
import { Reveal } from "./Reveal";

const solutions = [
  { image: workerAsset.url, alt: "Ouvrier d’embouteillage équipé d’un casque et d’un gilet", icon: Camera, title: "Contrôle EPI", label: "L’équipement, avant l’entrée.", description: "À l’entrée de la zone, la borne contrôle le casque, le gilet et les chaussures de sécurité en moins de 30 secondes.", points: ["Casque de protection", "Gilet de sécurité", "Chaussures adaptées"], status: "Équipements de protection" },
  { image: riskAsset.url, alt: "Technicien signalant un risque sur une tablette", icon: AlertTriangle, title: "Signalement des risques", label: "Un danger ne doit pas rester invisible.", description: "L’opérateur choisit le type de danger et sa gravité. Le signalement rejoint immédiatement le suivi HSE, sans papier.", points: ["Type de risque", "Niveau de gravité", "Zone concernée"], status: "Observation de la zone" },
  { image: hseAsset.url, alt: "Équipe HSE autour d’un tableau de bord", icon: ChartNoAxesCombined, title: "Pilotage HSE", label: "Une vision claire de chaque zone.", description: "Le responsable HSE traite chaque signalement en moins de 48 h et suit les écarts par atelier.", points: ["Suivi des alertes", "Contrôles par zone", "Actions de prévention"], status: "Suivi de la prévention" },
];

export function SolutionShowcase() {
  const [active, setActive] = useState(0);
  const selected = solutions[active] ?? solutions[0]!;
  return (
    <section id="solution" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="section-kicker">Notre solution</p><h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight md:text-5xl">La prévention prend une nouvelle dimension.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Une tablette de zone. Trois regards complémentaires sur la sécurité au travail.</p>
        </Reveal>
        <div role="tablist" aria-label="Notre solution" className="mb-8 flex flex-wrap gap-2 border-b border-border pb-4">
          {solutions.map((item, index) => (
            <button key={item.title} role="tab" aria-selected={index === active} aria-controls="solution-panel" onClick={() => setActive(index)} onMouseEnter={() => setActive(index)}
              className={`option-tab ${index === active ? "option-tab-active" : ""}`}>
              <item.icon className="size-4" />{item.title}
            </button>
          ))}
        </div>
        <div id="solution-panel" role="tabpanel" className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-2xl">
            {solutions.map((s, i) => (
              <img key={s.title} src={s.image} alt={s.alt} loading={i === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            ))}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 bg-linear-to-t from-background/90 to-transparent px-5 py-4">
              <ShieldCheck className="size-5 shrink-0 text-primary" /><span className="text-sm font-medium">{selected.status}</span><span className="ml-auto text-xs tabular-nums">0{active + 1} / 03</span>
            </div>
          </div>
          <div key={active} className="panel-in">
            <selected.icon className="mb-5 size-8 text-primary" />
            <h3 className="font-display text-2xl font-semibold md:text-3xl">{selected.label}</h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{selected.description}</p>
            <ul className="my-7 space-y-3">{selected.points.map((p, i) => <li key={p} className="panel-in flex items-center gap-3 text-sm" style={{ animationDelay: `${120 + i * 80}ms` }}><Check className="size-4 text-primary" />{p}</li>)}</ul>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3">Nous contacter <ArrowRight className="size-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
