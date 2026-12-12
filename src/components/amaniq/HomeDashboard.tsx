import * as React from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight, BadgeCheck, CalendarDays, ChevronDown, ClipboardCheck, Eye, GraduationCap, Info, Inbox,
  MapPin, MapPinned, Minus, ScanLine, ShieldAlert, TrendingDown, TrendingUp, Wrench, X, type LucideIcon,
} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Label, LabelList, Line, LineChart, Pie, PieChart,
  PolarAngleAxis, PolarRadiusAxis, RadialBar, RadialBarChart, ReferenceLine, XAxis, YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

import { TopMenu } from "./TopMenu";
import {
  DEMO, TARGET, buildHistory, buildTimeline, goNav, ppeSeries, priorityOf, priorityRank, useHomeData,
  type HomeData, type HomeReport, type Priority, type TimelineEvent, type TimelineKind, type Tone,
} from "./homeData";

/* Palette AMANIQ (indépendante du thème shadcn de l'app) */
const NAVY = "#0B1D33";
const BLUE = "#2455D6";
const SKY = "#36B9E9";
const TEAL = "#18B6A3";
const INK = "#172B4D";
const MUTED = "#5F6F86"; // #718198 assombri pour un contraste AA sur fond blanc
const GRID = "#E3E9F4";
const TRACK = "#EAF0FA";

const REDUCED = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ---------- briques communes ---------- */

/** Chiffre qui défile jusqu'à sa valeur. */
function Ticker({ value }: { value: number }) {
  const [n, setN] = React.useState(REDUCED() ? value : 0);
  React.useEffect(() => {
    if (REDUCED()) { setN(value); return; }
    let raf = 0;
    const start = performance.now();
    const run = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / 1000));
      setN(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{n}</>;
}

function Delta({ value, unit, goodWhenUp = true }: { value: number; unit: string; goodWhenUp?: boolean }) {
  const Icon = value === 0 ? Minus : value > 0 ? TrendingUp : TrendingDown;
  const tone = value === 0 ? "flat" : value > 0 === goodWhenUp ? "good" : "bad";
  return (
    <span className={`hd-delta ${tone}`}>
      <Icon aria-hidden />
      {value > 0 ? "+" : ""}{value} {unit}
      <span className="hd-sr"> par rapport à hier</span>
    </span>
  );
}

function Empty({ Icon, title, text }: { Icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="hd-emptybox">
      <span><Icon aria-hidden /></span>
      <b>{title}</b>
      <p>{text}</p>
    </div>
  );
}

const DemoTag = ({ label = "Démo" }: { label?: string }) => (
  <span className="hd-tag" title="Donnée de démonstration (simulée)">{label}</span>
);

const ScopeTag = () => <span className="hd-tag scope" title="Cet indicateur n'est pas ventilé par zone">Toutes zones</span>;

/** Bouton avec la date : ouvre un mini calendrier. */
function DateButton() {
  const [open, setOpen] = React.useState(false);
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  return (
    <div className="hd-date-wrap" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" className="hd-date" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)}>
        <CalendarDays aria-hidden />{now.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long" })}
      </button>
      {open && (
        <div className="hd-pop" tabIndex={-1}>
          <strong>{now.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</strong>
          <div className="hd-cal">
            {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => <b key={i}>{d}</b>)}
            {Array.from({ length: offset }, (_, i) => <span key={`v${i}`} />)}
            {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === now.getDate() ? "today" : ""}>{i + 1}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- chargement ---------- */
function Skeleton() {
  return (
    <div className="hd-skel-wrap" role="status" aria-label="Chargement du tableau de bord">
      <div className="hd-bar"><div className="hd-skel" style={{ width: 280, height: 34 }} /><div className="hd-skel" style={{ width: 200, height: 40 }} /></div>
      <div className="hd-kpis">{[0, 1, 2, 3].map((i) => <div key={i} className="hd-skel" style={{ height: 150 }} />)}</div>
      <div className="hd-skel hd-c4" style={{ height: 300 }} />
      <div className="hd-skel hd-c4" style={{ height: 300 }} />
      <div className="hd-skel hd-c4" style={{ height: 300 }} />
      <div className="hd-skel hd-c8" style={{ height: 290 }} />
      <div className="hd-skel hd-c4" style={{ height: 290 }} />
    </div>
  );
}

/* ---------- 0. Indicateurs clés ---------- */
type Kpi = {
  Icon: LucideIcon; label: string; value: number; of?: number; goto: string; gotoLabel: string; scope?: boolean;
  metrics: { label: string; value: string | number; tone?: "good" | "bad" | "warn" }[];
  delta: { value: number; unit: string; goodWhenUp?: boolean };
};

function Kpis({ items }: { items: Kpi[] }) {
  return (
    <div className="hd-kpis">
      {items.map(({ Icon, label, value, of, goto, gotoLabel, scope, metrics, delta }, i) => (
        <article key={label} className="hd-kpi" style={{ animationDelay: `${i * 60}ms` }}>
          <header>
            <span className="hd-kpi-ico"><Icon aria-hidden /></span>
            <h2>{label}</h2>
            {scope && <ScopeTag />}
            <button type="button" className="hd-kpi-go" aria-label={gotoLabel} title={gotoLabel} onClick={() => goNav(goto)}>
              <ArrowUpRight aria-hidden />
            </button>
          </header>
          <div className="hd-kpi-main">
            <div className="hd-kpi-value"><Ticker value={value} />{of !== undefined && <small> / {of}</small>}</div>
            <Delta {...delta} />
          </div>
          <dl className="hd-kpi-metrics">
            {metrics.map((m) => (
              <div key={m.label}>
                <dd className={m.tone}>{m.value}</dd>
                <dt>{m.label}</dt>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}

/* ---------- A. Conformité EPI : jauge ---------- */
const gaugeConfig = { rate: { label: "Conformité", color: BLUE } } satisfies ChartConfig;

function EpiGauge({ data, delay }: { data: HomeData; delay: number }) {
  const ok = data.rate >= TARGET;
  const gap = TARGET - data.rate;
  return (
    <Card className="hd-card hd-c4 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <CardTitle>Conformité EPI</CardTitle>
        <CardDescription>Contrôles du jour · toutes zones</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <div role="img" aria-label={`Conformité EPI ${data.rate} pour cent, ${data.conform} contrôles conformes sur ${data.checks}`}>
          <ChartContainer config={gaugeConfig} className="mx-auto aspect-square hd-gauge-h">
            <RadialBarChart data={[{ name: "rate", rate: data.rate, fill: ok ? "url(#g-epi-ok)" : "url(#g-epi)" }]}
              innerRadius="76%" outerRadius="100%" startAngle={90} endAngle={-270}>
              <defs>
                <linearGradient id="g-epi" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={BLUE} /><stop offset="100%" stopColor={SKY} />
                </linearGradient>
                <linearGradient id="g-epi-ok" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={BLUE} /><stop offset="100%" stopColor={TEAL} />
                </linearGradient>
              </defs>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} angleAxisId={0} />
              <RadialBar dataKey="rate" angleAxisId={0} cornerRadius={12} background={{ fill: TRACK }} animationDuration={1200} />
              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan x={viewBox.cx} y={viewBox.cy} style={{ fill: INK, fontSize: 34, fontWeight: 800 }}>{data.rate} %</tspan>
                        <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 24} style={{ fill: MUTED, fontSize: 12 }}>conformes</tspan>
                      </text>
                    );
                  }
                }} />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
        </div>
      </CardContent>
      <div className="hd-foot">
        <Delta value={data.rate - DEMO.yesterday.rate} unit="pt vs hier" />
        <span className={`hd-goal ${ok ? "ok" : ""}`}>{ok ? "Objectif 90 % atteint" : `${gap} pt sous l'objectif de ${TARGET} %`}</span>
        <p>{data.conform} conformes sur {data.checks} contrôles</p>
      </div>
    </Card>
  );
}

/* ---------- B. État des signalements : donut ---------- */
const reportsConfig = {
  todo: { label: "À traiter", color: BLUE },
  doing: { label: "En cours", color: SKY },
  done: { label: "Traités", color: TEAL },
} satisfies ChartConfig;

function ReportsDonut({ reports, scope, delay }: { reports: { todo: number; doing: number; done: number }; scope: string; delay: number }) {
  const keys = ["todo", "doing", "done"] as const;
  const total = reports.todo + reports.doing + reports.done;
  const rows = keys.map((k) => ({ status: k, count: reports[k], fill: `var(--color-${k})` }));
  return (
    <Card className="hd-card hd-c4 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <CardTitle>État des signalements</CardTitle>
        <CardDescription>{scope}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-center pb-0">
        {total === 0 ? (
          <Empty Icon={BadgeCheck} title="Aucun signalement" text="Rien à traiter pour cette sélection." />
        ) : (
          <div className="hd-donut-row">
            <div role="img" aria-label={`${total} signalements : ${reports.todo} à traiter, ${reports.doing} en cours, ${reports.done} traités`}>
              <ChartContainer config={reportsConfig} className="aspect-square hd-donut-h shrink-0">
                <PieChart>
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="status" />} />
                  <Pie data={rows} dataKey="count" nameKey="status" innerRadius="64%" outerRadius="100%"
                    paddingAngle={3} cornerRadius={5} strokeWidth={0} animationDuration={1100}>
                    <Label content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        return (
                          <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                            <tspan x={viewBox.cx} y={viewBox.cy} style={{ fill: INK, fontSize: 30, fontWeight: 800 }}>{total}</tspan>
                            <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 20} style={{ fill: MUTED, fontSize: 12 }}>au total</tspan>
                          </text>
                        );
                      }
                    }} />
                  </Pie>
                </PieChart>
              </ChartContainer>
            </div>
            <ul className="hd-legend">
              {keys.map((k) => (
                <li key={k}><i style={{ background: reportsConfig[k].color }} />{reportsConfig[k].label}<b>{reports[k]}</b></li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------- C. Conformité par zone ---------- */
const zonesConfig = { rate: { label: "Conformité (%)", color: BLUE } } satisfies ChartConfig;

function ZoneTick({ x = 0, y = 0, payload, dim }: { x?: number; y?: number; payload?: { value: string }; dim?: Set<string> }) {
  const v = payload?.value ?? "";
  const words = v.split(" ");
  let l1 = v;
  let l2 = "";
  if (v.length > 13 && words.length > 1) {
    let best = 1;
    for (let i = 1; i < words.length; i++) {
      if (Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length) <
          Math.abs(words.slice(0, best).join(" ").length - words.slice(best).join(" ").length)) best = i;
    }
    l1 = words.slice(0, best).join(" ");
    l2 = words.slice(best).join(" ");
  }
  return (
    <text x={x - 4} y={y} textAnchor="end" fill={INK} fontSize={12} opacity={dim?.has(v) ? 0.45 : 1}>
      <tspan x={x - 4} dy={l2 ? "-0.2em" : "0.35em"}>{l1}</tspan>
      {l2 && <tspan x={x - 4} dy="1.2em">{l2}</tspan>}
    </text>
  );
}

function ZonesBars({ zones, selected, delay }: { zones: HomeData["zones"]; selected: string; delay: number }) {
  const dim = new Set(selected === "all" ? [] : zones.filter((z) => z.name !== selected).map((z) => z.name));
  return (
    <Card className="hd-card hd-c4 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <CardTitle>Conformité par zone</CardTitle>
        <CardDescription>Objectif cible : {TARGET} %</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <div role="img" aria-label={`Conformité par zone : ${zones.map((z) => `${z.name} ${z.rate} %`).join(", ")}`}>
          <ChartContainer config={zonesConfig} className="aspect-auto w-full hd-chart-h">
            <BarChart data={zones} layout="vertical" margin={{ left: 0, right: 38, top: 20, bottom: 0 }} accessibilityLayer>
              <XAxis type="number" hide domain={[0, 100]} />
              <YAxis type="category" dataKey="name" width={118} tickLine={false} axisLine={false} tick={<ZoneTick dim={dim} />} />
              <ChartTooltip cursor={{ fill: "rgba(36,85,214,.06)" }} content={<ChartTooltipContent hideLabel />} />
              <ReferenceLine x={TARGET} stroke={NAVY} strokeDasharray="4 4" strokeOpacity={0.55}
                label={{ value: `Objectif ${TARGET} %`, position: "top", fontSize: 11, fill: MUTED }} />
              <Bar dataKey="rate" radius={6} barSize={16} background={{ fill: TRACK, radius: 6 }} animationDuration={1200}>
                {zones.map((z) => (
                  <Cell key={z.name} fill={z.rate >= TARGET ? TEAL : BLUE} fillOpacity={dim.has(z.name) ? 0.35 : 1} />
                ))}
                <LabelList dataKey="rate" position="right" fontSize={12} fontWeight={700} fill={INK} formatter={(v: unknown) => `${v} %`} />
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>
        <ul className="hd-key">
          <li><i style={{ background: TEAL }} />Conforme (≥ {TARGET} %)</li>
          <li><i style={{ background: BLUE }} />Sous l'objectif</li>
        </ul>
      </CardContent>
    </Card>
  );
}

/* ---------- D. Évolution de la conformité ---------- */
const trendConfig = { rate: { label: "Conformité EPI (%)", color: BLUE } } satisfies ChartConfig;

function TrendChart({ rate, period, onPeriod, delay }: { rate: number; period: 7 | 30; onPeriod: (p: 7 | 30) => void; delay: number }) {
  const rows = React.useMemo(() => buildHistory(period, rate), [period, rate]);
  const first = rows[0]?.rate ?? rate;
  const change = rate - first;
  return (
    <Card className="hd-card hd-c8 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <div className="hd-cardhead">
          <div>
            <CardTitle>Évolution de la conformité</CardTitle>
            <CardDescription>
              {period} derniers jours · <b className={change >= 0 ? "up" : "down"}>{change > 0 ? "+" : ""}{change} pt</b> sur la période <DemoTag label="Historique démo" />
            </CardDescription>
          </div>
          <div className="hd-seg" role="group" aria-label="Période du graphique">
            {([7, 30] as const).map((p) => (
              <button key={p} type="button" aria-pressed={period === p} className={period === p ? "on" : ""} onClick={() => onPeriod(p)}>{p} j</button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <div role="img" aria-label={`Évolution de la conformité sur ${period} jours, de ${first} % à ${rate} %`}>
          <ChartContainer config={trendConfig} className="aspect-auto w-full hd-chart-h">
            <LineChart data={rows} margin={{ top: 14, left: 0, right: 16 }}>
              <CartesianGrid vertical={false} stroke={GRID} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12, fill: MUTED }} minTickGap={period === 30 ? 18 : 4} />
              <YAxis domain={[60, 100]} ticks={[60, 70, 80, 90, 100]} width={40} tickLine={false} axisLine={false}
                tick={{ fontSize: 12, fill: MUTED }} tickFormatter={(v: number) => `${v} %`} />
              <ChartTooltip cursor={{ stroke: BLUE, strokeDasharray: "4 4" }} content={<ChartTooltipContent indicator="line" />} />
              <ReferenceLine y={TARGET} stroke={TEAL} strokeDasharray="6 4" strokeWidth={1.5}
                label={{ value: `Objectif ${TARGET} %`, position: "insideTopLeft", dy: -22, fontSize: 11, fill: TEAL, fontWeight: 600 }} />
              <Line dataKey="rate" type="monotone" stroke={BLUE} strokeWidth={3}
                dot={period === 7 ? { r: 4, fill: "#fff", stroke: BLUE, strokeWidth: 2 } : false}
                activeDot={{ r: 6, fill: BLUE, stroke: "#fff", strokeWidth: 2 }} animationDuration={1300} />
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}

/* ---------- E. Écarts EPI par équipement ---------- */
const gapsConfig = { count: { label: "Écarts", color: BLUE } } satisfies ChartConfig;

function PpeGaps({ gaps, delay }: { gaps: { name: string; count: number }[]; delay: number }) {
  const rows = ppeSeries(gaps);
  const total = rows.reduce((a, g) => a + g.count, 0);
  const max = Math.max(...rows.map((r) => r.count));
  return (
    <Card className="hd-card hd-c4 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <CardTitle>Écarts EPI par équipement</CardTitle>
        <CardDescription>{total} écart{total > 1 ? "s" : ""} détecté{total > 1 ? "s" : ""} au total · toutes zones</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-center pb-0">
        {total === 0 ? (
          <Empty Icon={BadgeCheck} title="Aucun écart EPI" text="Aucun équipement manquant n'a été enregistré." />
        ) : (
          <div role="img" aria-label={`Écarts EPI : ${rows.map((r) => `${r.name} ${r.count}`).join(", ")}`}>
            <ChartContainer config={gapsConfig} className="aspect-auto w-full hd-chart-h">
              <BarChart data={rows} margin={{ top: 22, left: 0, right: 0, bottom: 0 }} accessibilityLayer>
                <CartesianGrid vertical={false} stroke={GRID} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 11.5, fill: INK }} interval={0} />
                <YAxis hide allowDecimals={false} domain={[0, max + 1]} />
                <ChartTooltip cursor={{ fill: "rgba(36,85,214,.06)" }} content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={34} animationDuration={1200}>
                  {rows.map((r) => <Cell key={r.name} fill={r.count === max ? BLUE : SKY} />)}
                  <LabelList dataKey="count" position="top" fontSize={12} fontWeight={700} fill={INK} />
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------- Alertes et actions prioritaires ---------- */
const PRIO_CLASS: Record<Priority, string> = { Critique: "crit", "Élevé": "high", Moyen: "mid", Faible: "low" };
const STATUS_CLASS: Record<string, string> = { "À traiter": "todo", "En cours": "doing", "Traité": "done" };

function AlertDialog({ report, onClose }: { report: HomeReport; onClose: () => void }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prio = priorityOf(report);
  React.useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const first = ref.current?.querySelector<HTMLElement>("button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
      if (e.key === "Tab" && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button"));
        if (!f.length) return;
        const a = f[0];
        const b = f[f.length - 1];
        if (!a || !b) return;
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => { document.removeEventListener("keydown", onKey, true); opener?.focus?.(); };
  }, [onClose]);
  const rows: [string, React.ReactNode][] = [
    ["Référence", report.id],
    ["Zone", report.zone],
    ["Priorité", <span key="p" className={`hd-badge prio-${PRIO_CLASS[prio]}`}>{prio}</span>],
    ["Signalé", `Aujourd'hui · ${report.at}`],
    ["Statut", <span key="s" className={`hd-badge st-${STATUS_CLASS[report.status] ?? "todo"}`}>{report.status}</span>],
    ["Signalé par", report.byName ?? "Collaborateur"],
    ...(report.doneAt ? ([["Traité à", report.doneAt]] as [string, React.ReactNode][]) : []),
  ];
  return createPortal(
    <div className="hd-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="hd-dialog" role="dialog" aria-modal="true" aria-labelledby="hd-dlg-title" ref={ref}>
        <button type="button" className="hd-dialog-x" aria-label="Fermer" onClick={onClose}><X aria-hidden /></button>
        <p className="hd-eyebrow">Alerte HSE</p>
        <h2 id="hd-dlg-title">{report.cat}</h2>
        <dl className="hd-dl">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="hd-dialog-actions">
          <button type="button" className="hd-btn primary" onClick={() => { onClose(); goNav("dash"); }}>Ouvrir dans Pilotage HSE</button>
          <button type="button" className="hd-btn" onClick={onClose}>Fermer</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Alerts({ rows, delay }: { rows: HomeReport[]; delay: number }) {
  const [open, setOpen] = React.useState<HomeReport | null>(null);
  const close = React.useCallback(() => setOpen(null), []);
  const sorted = [...rows]
    .map((r, i) => ({ r, i, p: priorityOf(r) }))
    .sort((a, b) =>
      Number(a.r.status === "Traité") - Number(b.r.status === "Traité") ||
      priorityRank(a.p) - priorityRank(b.p) || a.i - b.i)
    .slice(0, 5);
  const openCount = rows.filter((r) => r.status !== "Traité").length;
  return (
    <Card className="hd-card hd-c7 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <div className="hd-cardhead">
          <div>
            <CardTitle>Alertes et actions prioritaires</CardTitle>
            <CardDescription>{openCount} alerte{openCount > 1 ? "s" : ""} ouverte{openCount > 1 ? "s" : ""} · triées par priorité</CardDescription>
          </div>
          <button type="button" className="hd-link" onClick={() => goNav("dash")}>Tout voir <ArrowUpRight aria-hidden /></button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 px-0 pb-0">
        {sorted.length === 0 ? (
          <Empty Icon={Inbox} title="Aucune alerte" text="Aucun signalement pour cette sélection." />
        ) : (
          <ul className="hd-alerts">
            {sorted.map(({ r, p }) => (
              <li key={r.id} className={`hd-alert ${PRIO_CLASS[p]}${r.status === "Traité" ? " closed" : ""}`}>
                <span className="hd-alert-ico"><ShieldAlert aria-hidden /></span>
                <div className="hd-alert-main">
                  <b>{r.cat}</b>
                  <span><MapPin aria-hidden />{r.zone} · Aujourd'hui, {r.at}</span>
                </div>
                <span className={`hd-badge prio-${PRIO_CLASS[p]}`}>{p}</span>
                <span className={`hd-badge st-${STATUS_CLASS[r.status] ?? "todo"}`}>{r.status}</span>
                <button type="button" className="hd-btn sm" onClick={() => setOpen(r)} aria-label={`Consulter ${r.id} : ${r.cat}`}>
                  <Eye aria-hidden />Consulter
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      {open && <AlertDialog report={open} onClose={close} />}
    </Card>
  );
}

/* ---------- Activité récente ---------- */
const KIND_ICON: Record<TimelineKind, LucideIcon> = {
  check: ScanLine, risk: ShieldAlert, action: Wrench, training: GraduationCap, zone: BadgeCheck,
};

function Activity({ events, delay }: { events: TimelineEvent[]; delay: number }) {
  return (
    <Card className="hd-card hd-c5 flex flex-col gap-2 py-4" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader className="pb-0">
        <CardTitle>Activité récente</CardTitle>
        <CardDescription>Dernières actions sur le site</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        {events.length === 0 ? (
          <Empty Icon={Inbox} title="Aucune activité" text="Les actions apparaîtront ici dès qu'elles seront enregistrées." />
        ) : (
          <ol className="hd-timeline">
            {events.slice(0, 7).map((e) => {
              const Icon = KIND_ICON[e.kind];
              return (
                <li key={e.id} className={`tone-${e.tone satisfies Tone}`}>
                  <span className="hd-tl-ico"><Icon aria-hidden /></span>
                  <div className="hd-tl-body">
                    <b>{e.title} {e.demo && <DemoTag />}</b>
                    <span>{e.detail}</span>
                    <small>{e.actor}</small>
                  </div>
                  <div className="hd-tl-side">
                    <time>{e.time ?? "Aujourd'hui"}</time>
                    <span className={`hd-badge tone-${e.tone}`}>{e.status}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------- barre de titre + filtres ---------- */
function Toolbar({ zones, zone, onZone }: { zones: string[]; zone: string; onZone: (z: string) => void }) {
  return (
    <div className="hd-bar">
      <div className="hd-title">
        <h1>Tableau de bord sécurité</h1>
        <p>{zone === "all" ? "Toutes les zones industrielles" : `Zone · ${zone}`}</p>
      </div>
      <div className="hd-tools">
        <span className="hd-note" title="Les évolutions « vs hier », l'historique du graphique et les contrôles de l'activité marqués « Démo » sont simulés.">
          <Info aria-hidden />Données de démonstration partielles
        </span>
        <label className="hd-select">
          <MapPinned aria-hidden />
          <span className="hd-sr">Filtrer par zone</span>
          <select value={zone} onChange={(e) => onZone(e.target.value)}>
            <option value="all">Toutes les zones</option>
            {zones.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
          <ChevronDown aria-hidden />
        </label>
        <DateButton />
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export function HomeDashboard() {
  const [target, setTarget] = React.useState<Element | null>(null);
  const [zone, setZone] = React.useState("all");
  const [period, setPeriod] = React.useState<7 | 30>(7);
  const [ready, setReady] = React.useState(false);
  const home = useHomeData();

  React.useEffect(() => { setTarget(document.getElementById("home-react")); }, []);

  // le squelette reste visible un court instant pour éviter un affichage saccadé
  React.useEffect(() => {
    if (!home || ready) return;
    const t = setTimeout(() => setReady(true), REDUCED() ? 0 : 450);
    return () => clearTimeout(t);
  }, [home, ready]);

  const data = home?.data;
  const run = home?.run ?? 0;
  const zoneNames = data?.zones.map((z) => z.name) ?? [];
  const sel = zone !== "all" && zoneNames.includes(zone) ? zone : "all";

  const content = React.useMemo(() => {
    if (!data) return null;
    const inZone = (r: HomeReport) => sel === "all" || r.zone === sel;
    const all = data.recent ?? [];
    const rows = all.filter(inZone);
    const count = (s: string) => rows.filter((r) => r.status === s).length;
    // « toutes zones » : totaux exacts fournis par l'app ; par zone : calcul sur les signalements récents
    const reports = sel === "all" || !data.recent
      ? data.reports
      : { todo: count("À traiter"), doing: count("En cours"), done: count("Traité") };
    const open = reports.todo + reports.doing;
    const zonesOk = data.zones.filter((z) => z.rate >= TARGET).length;
    const formed = data.formed ?? 0;
    const people = data.people ?? 0;
    const kpis: Kpi[] = [
      {
        Icon: ClipboardCheck, label: "Contrôles du jour", value: data.checks, goto: "scan", gotoLabel: "Ouvrir le scan caméra EPI", scope: sel !== "all",
        metrics: [
          { label: "Conformes", value: data.conform, tone: "good" },
          { label: "Conformité", value: `${data.rate} %` },
          { label: "Écarts", value: data.checks - data.conform, tone: data.checks - data.conform > 0 ? "warn" : undefined },
        ],
        delta: { value: data.checks - DEMO.yesterday.checks, unit: "vs hier" },
      },
      {
        Icon: ShieldAlert, label: "Signalements ouverts", value: open, goto: "dash", gotoLabel: "Ouvrir le pilotage HSE",
        metrics: [
          { label: "À traiter", value: reports.todo, tone: reports.todo > 0 ? "bad" : undefined },
          { label: "En cours", value: reports.doing },
          { label: "Traités", value: reports.done, tone: "good" },
        ],
        delta: { value: open - DEMO.yesterday.open, unit: "vs hier", goodWhenUp: false },
      },
      {
        Icon: GraduationCap, label: "Formations validées", value: formed, of: people, goto: "form", gotoLabel: "Ouvrir la formation flash", scope: sel !== "all",
        metrics: [
          { label: "Formés", value: formed },
          { label: "Effectif", value: people },
          { label: "Participation", value: `${people ? Math.round((formed / people) * 100) : 0} %` },
        ],
        delta: { value: formed - DEMO.yesterday.formed, unit: "vs hier" },
      },
      {
        Icon: MapPinned, label: "Conformité des zones", value: zonesOk, of: data.zones.length, goto: "dash", gotoLabel: "Ouvrir le pilotage HSE",
        metrics: [
          { label: "Conformes", value: zonesOk, tone: "good" },
          { label: "Sous le seuil", value: data.zones.length - zonesOk, tone: data.zones.length - zonesOk > 0 ? "warn" : undefined },
          { label: "Objectif", value: `${TARGET} %` },
        ],
        delta: { value: zonesOk - DEMO.yesterday.zonesOk, unit: "vs hier" },
      },
    ];
    return { rows, reports, kpis, timeline: buildTimeline(data, sel) };
  }, [data, sel]);

  const dash = !data || !content || !ready ? (
    <Skeleton />
  ) : (
    <>
      <Toolbar zones={zoneNames} zone={sel} onZone={setZone} />
      <Kpis key={`kpi${run}`} items={content.kpis} />
      <EpiGauge key={`epi${run}`} data={data} delay={0} />
      <ReportsDonut key={`rep${run}`} reports={content.reports} delay={70}
        scope={sel === "all" ? "Par statut de traitement · toutes zones" : `Par statut · ${sel}`} />
      <ZonesBars key={`zone${run}`} zones={data.zones} selected={sel} delay={140} />
      <TrendChart key={`trend${run}`} rate={data.rate} period={period} onPeriod={setPeriod} delay={210} />
      <PpeGaps key={`gap${run}`} gaps={data.ppeGaps ?? []} delay={280} />
      <Alerts key={`al${run}`} rows={content.rows} delay={350} />
      <Activity key={`act${run}`} events={content.timeline} delay={420} />
    </>
  );

  return (
    <>
      {target && createPortal(dash, target)}
      <TopMenu data={data} />
    </>
  );
}
