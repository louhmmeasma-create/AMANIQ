import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  ChartNoAxesCombined,
  Check,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "./Reveal";

const solutions = [
  { key: "epi", image: "/assets/epi-casque.jpg", icon: Camera, position: "object-right" },
  { key: "risk", image: "/assets/epi-terrain.jpg", icon: AlertTriangle, position: "object-center" },
  {
    key: "hse",
    image: "/assets/equipe-hse.jpg",
    icon: ChartNoAxesCombined,
    position: "object-center",
  },
] as const;

export function SolutionShowcase() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const selected = solutions[active] ?? solutions[0]!;
  const selectedKey = `landing.tabs.${selected.key}`;

  return (
    <section id="solution" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">{t("landing.solutionKicker")}</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight md:text-5xl">
              {t("landing.solutionHeading")}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t("landing.solutionSub")}
          </p>
        </Reveal>
        <div
          role="tablist"
          aria-label={t("landing.solutionKicker")}
          className="mb-8 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {solutions.map((item, index) => (
            <button
              key={item.key}
              role="tab"
              aria-selected={index === active}
              aria-controls="solution-panel"
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              className={`option-tab ${index === active ? "option-tab-active" : ""}`}
            >
              <item.icon className="size-4" />
              {t(`landing.tabs.${item.key}.title`)}
            </button>
          ))}
        </div>
        <div
          id="solution-panel"
          role="tabpanel"
          className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]"
        >
          <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-2xl">
            {solutions.map((s, i) => (
              <img
                key={s.key}
                src={s.image}
                alt={t(`landing.tabs.${s.key}.imageAlt`)}
                loading={i === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover ${s.position} transition-all duration-700 ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 bg-linear-to-t from-background from-35% to-transparent px-5 pb-4 pt-12">
              <ShieldCheck className="size-5 shrink-0 text-primary" />
              <span className="text-sm font-medium">{t(`${selectedKey}.status`)}</span>
              <span className="ml-auto text-xs tabular-nums">0{active + 1} / 03</span>
            </div>
          </div>
          <div key={active} className="panel-in">
            <selected.icon className="mb-5 size-8 text-primary" />
            <h3 className="font-display text-2xl font-semibold md:text-3xl">
              {t(`${selectedKey}.label`)}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t(`${selectedKey}.desc`)}
            </p>
            <ul className="my-7 space-y-3">
              {[1, 2, 3].map((point, i) => (
                <li
                  key={point}
                  className="panel-in flex items-center gap-3 text-sm"
                  style={{ animationDelay: `${120 + i * 80}ms` }}
                >
                  <Check className="size-4 text-primary" />
                  {t(`${selectedKey}.p${point}`)}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
            >
              {t("landing.contactBtn")} <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}