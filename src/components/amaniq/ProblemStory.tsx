import { useEffect, useRef, useState } from "react";
import { CalendarDays, ClipboardList, Clock, GraduationCap, HardHat, TrendingDown, Timer, Users } from "lucide-react";
import { Reveal } from "./Reveal";

const stats = [
  { value: 300, prefix: "≈ ", suffix: "", label: "personnes exposées chaque jour", image: "/assets/coeur-gants.jpg", fit: "object-cover", icon: Users },
  { value: 30, prefix: "< ", suffix: " s", label: "visées pour un passage à la borne", image: "/assets/tablette-station.jpg", fit: "object-cover", icon: Timer },
  { value: 30, prefix: "− ", suffix: " %", label: "de non-conformités EPI, objectif à vérifier", image: "/assets/glissade.jpg", fit: "object-contain bg-white", icon: TrendingDown },
  { value: 48, prefix: "< ", suffix: " h", label: "visées pour traiter un signalement", image: "/assets/vanne-bassin.jpg", fit: "object-cover", icon: Clock },
];

const whys = [
  { tag: "Symptôme", text: "Moins d’un risque signalé par semaine et par atelier : les écarts EPI sont vus, pas remontés." },
  { tag: "Pourquoi ?", text: "Signaler prend du temps : papier, oral, en fin de poste." },
  { tag: "Pourquoi ?", text: "Le collaborateur craint le reproche et ne voit pas l’utilité." },
  { tag: "Pourquoi ?", text: "Rien ne revient vers lui : ni délai, ni suivi, ni reconnaissance." },
  { tag: "Cause racine", text: "Un circuit lent et opaque : la sécurité reste portée par le HSE, pas par les équipes." },
];

const alternatives = [
  { what: "Registre papier et affichage", icon: ClipboardList, why: "Traces incomplètes, aucun délai de traitement, pas de suivi des actions." },
  { what: "Réunion sécurité mensuelle", icon: CalendarDays, why: "Trop lente, peu participative, loin du quotidien de l’atelier." },
  { what: "Contrôle EPI par le chef d’équipe", icon: HardHat, why: "Ponctuel et subjectif, non tracé, aucune donnée pour piloter." },
  { what: "Formation sécurité annuelle", icon: GraduationCap, why: "Passive, sans rappel au poste : le geste est vite oublié." },
];

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const run = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        setN(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(run);
      };
      raf = requestAnimationFrame(run);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

/** La ligne se remplit au défilement : une goutte descend et chaque point tombe à son passage. */
function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLLIElement>(":scope > li"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const reached = atBottom ? rect.height : Math.max(0, Math.min(rect.height, window.innerHeight * 0.7 - rect.top));
      list.style.setProperty("--reached", `${reached}px`);
      for (const li of items) li.classList.toggle("why-on", reached >= li.offsetTop + 10);
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <ol ref={ref} className="why-line">
      <span className="why-drop" aria-hidden="true" />
      {whys.map((w, i) => (
        <li key={i} className={i === whys.length - 1 ? "why-root" : ""}>
          <span className="why-dot" aria-hidden="true" />
          <div className="why-body">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">{w.tag}</span>
            <p className="mt-1 text-base leading-relaxed">{w.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ProblemStory() {
  return (
    <>
      <section className="px-6 py-16 md:px-12">
        <dl className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <div className="stat-card">
                <div className="stat-photo"><img src={s.image} alt="" loading="lazy" className={s.fit} /></div>
                <span className="stat-icon" style={{ animationDelay: `${i * 0.4}s` }}><s.icon className="size-5" /></span>
                <dd className="stat-value font-display">{s.prefix}<Counter to={s.value} />{s.suffix}</dd>
                <dt className="px-5 pt-2 pb-6 text-sm text-muted-foreground">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="section-kicker">Le problème</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">Du symptôme à la cause.</h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">Pour les opérateurs de SOTHERMA, quand un risque ou un écart EPI apparaît en atelier, le signalement est lent, sans retour ni reconnaissance.</p>
          </Reveal>
          <Timeline />
        </div>
      </section>

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal><p className="section-kicker">Aujourd’hui</p><h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">Pourquoi l’existant ne suffit pas.</h2></Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {alternatives.map((a, i) => (
              <li key={a.what} className="h-full">
                <Reveal delay={i * 90} className="shine-card h-full">
                  <span className="shine-icon"><a.icon className="size-6" /></span>
                  <h3 className="font-display text-lg font-semibold">{a.what}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.why}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
