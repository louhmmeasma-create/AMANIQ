import * as React from "react";
import { kLocale } from "./kioskText";

/* ==========================================================================
   AMANIQ · données et règles du tableau de bord (point central)
   - Les données réelles viennent de app.js (window.__amaniqHome).
   - Tout ce qui est simulé est regroupé ici et marqué « démo ».
   ========================================================================== */

/** Objectif de conformité (%) affiché sur les graphiques et utilisé pour les zones. */
export const TARGET = 90;

export type HomeReport = {
  id: string;
  cat: string;
  zone: string; // nom de la zone
  sev: string; // Faible | Moyen | Élevé | (Critique)
  at: string; // heure du signalement
  status: string; // À traiter | En cours | Traité
  doneAt?: string;
  byName?: string | null;
};

export type HomeData = {
  checks: number;
  conform: number;
  rate: number;
  reports: { todo: number; doing: number; done: number };
  zones: { name: string; rate: number; now: boolean }[];
  formed?: number;
  people?: number;
  recent?: HomeReport[];
  ppeGaps?: { name: string; count: number }[];
  formations?: { who: string; team?: string; title: string; at: string }[];
  activity?: { type: string; who: string; team?: string; zone: string; ok: boolean; at: string }[];
  worker?: { name: string; team?: string } | null;
};

/* ---------- DONNÉES DE DÉMONSTRATION (non réelles) ---------- */
export const DEMO = {
  /** Valeurs « hier » servant à calculer les évolutions affichées. */
  yesterday: { rate: 86, checks: 37, open: 3, formed: 0, zonesOk: 1 },
  /** Contrôles EPI fictifs montrés dans l'activité tant que la borne n'en a enregistré aucun. */
  checks: [
    { who: "Amine Belhaj", team: "Ligne 2", ok: true, at: "09:20" },
    { who: "Réda Bakkali", team: "Quai", ok: false, at: "08:55" },
    { who: "Salma Idrissi", team: "Expédition", ok: true, at: "08:31" },
  ],
};

/* ---------- abonnement aux données de app.js ---------- */
export type HomeState = { data: HomeData; run: number } | null;

export function useHomeData(): HomeState {
  const [state, setState] = React.useState<HomeState>(null);
  React.useEffect(() => {
    // app.js envoie « amaniq:home » à chaque ouverture de l'accueil : les animations repartent.
    const update = () => {
      const data = (window as unknown as { __amaniqHome?: HomeData }).__amaniqHome;
      if (data) setState((prev) => ({ data, run: (prev?.run ?? 0) + 1 }));
    };
    update(); // données déjà publiées avant le montage de React
    window.addEventListener("amaniq:home", update);
    return () => window.removeEventListener("amaniq:home", update);
  }, []);
  return state;
}

/** Navigue vers un écran de l'app en réutilisant les boutons existants du menu latéral. */
export function goNav(id: string) {
  const el = document.querySelector<HTMLElement>(`#yt-sidebar .yt-item[data-nav="${id}"]`);
  el?.click();
}

/* ---------- priorités ---------- */
export type Priority = "Critique" | "Élevé" | "Moyen" | "Faible";
export const PRIORITY_ORDER: Priority[] = ["Critique", "Élevé", "Moyen", "Faible"];

/**
 * La borne ne connaît que Faible / Moyen / Élevé.
 * Règle d'escalade : un risque « Élevé » encore « À traiter » est affiché « Critique ».
 */
export function priorityOf(r: Pick<HomeReport, "sev" | "status">): Priority {
  if (r.sev === "Critique") return "Critique";
  if (r.sev === "Élevé" && r.status === "À traiter") return "Critique";
  if (r.sev === "Élevé") return "Élevé";
  if (r.sev === "Moyen") return "Moyen";
  return "Faible";
}

export const priorityRank = (p: Priority) => PRIORITY_ORDER.indexOf(p);

/* ---------- heures ---------- */
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** « 09:12 », « 9:12 PM » ou chiffres arabes → minutes depuis minuit (-1 si illisible). */
export function toMinutes(t?: string | null): number {
  if (!t) return -1;
  const s = t.replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));
  const m = s.match(/(\d{1,2})\D+(\d{2})/);
  if (!m) return -1;
  let h = Number(m[1]);
  const pm = /pm|م/i.test(s);
  const am = /am|ص/i.test(s);
  if (pm && h < 12) h += 12;
  if (am && h === 12) h = 0;
  return h * 60 + Number(m[2]);
}

/* ---------- EPI ---------- */
export const PPE_TYPES = ["Casque", "Gants", "Lunettes", "Chaussures", "Gilet"] as const;

/** « Casque de protection » → « Casque », etc. */
export function shortPpe(name: string): (typeof PPE_TYPES)[number] | null {
  const n = name.toLowerCase();
  if (n.startsWith("casque")) return "Casque";
  if (n.startsWith("gant")) return "Gants";
  if (n.startsWith("lunette")) return "Lunettes";
  if (n.startsWith("chaussure")) return "Chaussures";
  if (n.startsWith("gilet")) return "Gilet";
  return null;
}

export function ppeSeries(gaps: { name: string; count: number }[]) {
  const acc: Record<string, number> = Object.fromEntries(PPE_TYPES.map((t) => [t, 0]));
  gaps.forEach((g) => {
    const k = shortPpe(g.name);
    if (k) acc[k] = (acc[k] ?? 0) + g.count;
  });
  return PPE_TYPES.map((name) => ({ name, count: acc[name] ?? 0 }));
}

/* ---------- historique de conformité (DÉMO) ---------- */
/**
 * Historique fictif et déterministe. Les deux derniers points sont ancrés sur
 * « hier » (démo) et sur la valeur réelle du jour.
 */
export function buildHistory(days: number, rate: number) {
  const out: { day: string; rate: number }[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    let v = 82 + 5 * Math.sin(i * 0.85 + 1) + 2.5 * Math.sin(i * 2.1) + (i / days) * 3;
    if (i === days - 2) v = DEMO.yesterday.rate;
    if (i === days - 1) v = rate;
    out.push({
      day:
        days <= 7
          ? d.toLocaleDateString(kLocale(), { weekday: "short", day: "numeric" })
          : d.toLocaleDateString(kLocale(), { day: "numeric", month: "numeric" }),
      rate: Math.round(Math.max(60, Math.min(98, v))),
    });
  }
  return out;
}

/* ---------- fil d'activité ---------- */
export type Tone = "ok" | "warn" | "info" | "bad";
export type TimelineKind = "check" | "risk" | "action" | "training" | "zone";
export type TimelineEvent = {
  id: string;
  kind: TimelineKind;
  time: string | null;
  title: string;
  detail: string;
  actor: string;
  status: string;
  tone: Tone;
  demo?: boolean;
};

export function buildTimeline(data: HomeData, zone: string): TimelineEvent[] {
  const all = zone === "all";
  const events: TimelineEvent[] = [];

  // contrôles EPI (réels si enregistrés, sinon démo)
  const real = (data.activity ?? []).filter((a) => a.type === "check");
  const checks = real.length
    ? real.map((a, i) => ({ ...a, demo: false, i }))
    : DEMO.checks.map((a, i) => ({ ...a, type: "check", zone: data.zones.find((z) => z.now)?.name ?? "", demo: true, i }));
  checks.forEach((a) => {
    if (!all && a.zone !== zone) return;
    events.push({
      id: `chk${a.i}${a.demo ? "d" : ""}`,
      kind: "check",
      time: a.at,
      title: "Contrôle EPI effectué",
      detail: a.zone,
      actor: a.who + (a.team ? ` · ${a.team}` : ""),
      status: a.ok ? "Conforme" : "Écart détecté",
      tone: a.ok ? "ok" : "bad",
      demo: a.demo,
    });
  });

  // signalements → risque signalé, action corrective créée / clôturée
  (data.recent ?? []).forEach((r) => {
    if (!all && r.zone !== zone) return;
    events.push({
      id: `r${r.id}`,
      kind: "risk",
      time: r.at,
      title: "Nouveau risque signalé",
      detail: `${r.cat} · ${r.zone}`,
      actor: r.byName ? r.byName : "Collaborateur",
      status: priorityOf(r),
      tone: priorityOf(r) === "Critique" ? "bad" : priorityOf(r) === "Élevé" ? "warn" : "info",
    });
    if (r.status === "En cours") {
      events.push({
        id: `a${r.id}`,
        kind: "action",
        time: r.at,
        title: "Action corrective créée",
        detail: `${r.id} · ${r.cat}`,
        actor: "Responsable HSE",
        status: "En cours",
        tone: "info",
      });
    }
    if (r.status === "Traité") {
      events.push({
        id: `a${r.id}`,
        kind: "action",
        time: r.doneAt ?? r.at,
        title: "Action corrective clôturée",
        detail: `${r.id} · ${r.cat}`,
        actor: "Responsable HSE",
        status: "Traité",
        tone: "ok",
      });
    }
  });

  // formations (sans zone connue : visibles uniquement en « toutes zones »)
  if (all) {
    (data.formations ?? []).forEach((f, i) =>
      events.push({
        id: `f${i}`,
        kind: "training",
        time: f.at,
        title: "Formation validée",
        detail: f.title,
        actor: f.who + (f.team ? ` · ${f.team}` : ""),
        status: "Validée",
        tone: "ok",
      }),
    );
  }

  // zones conformes
  data.zones.forEach((z) => {
    if (z.rate < TARGET || (!all && z.name !== zone)) return;
    events.push({
      id: `z${z.name}`,
      kind: "zone",
      time: null,
      title: "Zone déclarée conforme",
      detail: `${z.name} · ${z.rate} %`,
      actor: "Système",
      status: "Conforme",
      tone: "ok",
    });
  });

  return events.sort((a, b) => toMinutes(b.time) - toMinutes(a.time));
}
