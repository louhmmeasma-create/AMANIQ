import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type PlatformTab =
  | "home"
  | "scan"
  | "identification"
  | "reporting"
  | "training"
  | "reflexe"
  | "hse"
  | "calibration"
  | "settings";

export type ZoneId = "emb" | "exp" | "fro" | "mnt";
export type PpeKey = "casque" | "gilet" | "chaussures" | "lunettes" | "gants";
export type RiskCategory = "sol" | "elec" | "machine" | "chim" | "epi" | "autre";
export type SeverityLevel = "low" | "medium" | "high";
export type ReportStatus = "open" | "progress" | "done";
export type ReflexeCategory = "epi" | "machine" | "manut" | "chute" | "chim" | "hygiene";

export type ZoneDef = {
  id: ZoneId;
  ppe: PpeKey[];
  targetCompliance: number;
};

export const ZONES: ZoneDef[] = [
  { id: "emb", ppe: ["casque", "gilet", "chaussures", "lunettes"], targetCompliance: 92 },
  { id: "exp", ppe: ["casque", "gilet", "chaussures"], targetCompliance: 94 },
  { id: "fro", ppe: ["casque", "gilet", "gants", "chaussures"], targetCompliance: 88 },
  { id: "mnt", ppe: ["casque", "lunettes", "gants", "chaussures"], targetCompliance: 90 },
];

export type Worker = {
  id: string;
  name: string;
  team: string;
  zone: ZoneId;
  hue: number;
};

export const WORKERS: Worker[] = [
  { id: "1042", name: "Amine Belhaj", team: "Ligne 2", zone: "emb", hue: 215 },
  { id: "1077", name: "Salma Idrissi", team: "Expédition", zone: "exp", hue: 200 },
  { id: "1093", name: "Youssef Amrani", team: "Maintenance", zone: "mnt", hue: 225 },
  { id: "1108", name: "Nadia Ouchen", team: "Qualité", zone: "emb", hue: 190 },
  { id: "1121", name: "Réda Bakkali", team: "Quai", zone: "exp", hue: 210 },
  { id: "1134", name: "Hind Fassi", team: "Chambre froide", zone: "fro", hue: 195 },
];

export type RiskReport = {
  id: string;
  cat: RiskCategory;
  zone: ZoneId;
  severity: SeverityLevel;
  description: string;
  photoDataUrl?: string;
  at: string;
  status: ReportStatus;
  byWorkerId?: string;
  isDemo?: boolean;
};

export type TrainingRecord = {
  module: PpeKey;
  score: number;
  total: number;
  at: string;
};

export type ReflexeTip = {
  id: string;
  cat: ReflexeCategory;
  title: string;
  body: string;
  zones: (ZoneId | "all")[];
  postes: string[];
  validated: boolean;
  isDemo?: boolean;
};

export type ReflexeHistoryItem = {
  tipId: string;
  title: string;
  cat: ReflexeCategory;
  zone: ZoneId;
  date: string;
};

export type NotificationItem = {
  id: string;
  titleKey: string;
  descKey: string;
  time: string;
  severity: "info" | "warn" | "alert";
  read: boolean;
};

export type AmaniqState = {
  zone: ZoneId;
  activeWorkerId: string;
  stats: { checks: number; conform: number; weeklyPerf: number };
  zoneCompliance: Record<ZoneId, number>;
  scores: Record<string, number>;
  fails: Record<string, { count: number; byPpe: Partial<Record<PpeKey, number>> }>;
  formations: Record<string, TrainingRecord>;
  reports: RiskReport[];
  reflexeTips: ReflexeTip[];
  reflexeHistory: ReflexeHistoryItem[];
  reflexeAckByDate: Record<string, string>;
  reflexeQuizByDate: Record<string, number>;
  aiConfig: {
    threshold: number;
    demoOutcome: "pass" | "fail";
  };
  prefs: {
    reducedMotion: boolean;
    highContrast: boolean;
  };
  notifications: NotificationItem[];
  challengeProgress: number;
  seq: number;
};

const STORAGE_KEY = "amaniq-platform-v2";

export const INITIAL_REFLEXE_TIPS: ReflexeTip[] = [
  {
    id: "rx-1",
    cat: "epi",
    title: "Casque attaché avant d’entrer",
    body: "Attachez la jugulaire de votre casque avant de franchir la porte de l’atelier afin qu’il reste en place en cas de choc.",
    zones: ["emb", "exp", "fro", "mnt"],
    postes: ["all"],
    validated: true,
    isDemo: true,
  },
  {
    id: "rx-2",
    cat: "chute",
    title: "Sol mouillé : baliser immédiatement",
    body: "En présence d’eau ou d’huile sur la ligne, posez un cône et signalez l’anomalie sans attendre.",
    zones: ["emb", "fro"],
    postes: ["Ligne 2", "Chambre froide", "Qualité"],
    validated: true,
    isDemo: true,
  },
  {
    id: "rx-3",
    cat: "machine",
    title: "Arrêt complet avant intervention",
    body: "Coupez et consignez la machine avant toute intervention près d’un convoyeur ou d’un organe en mouvement.",
    zones: ["emb", "mnt"],
    postes: ["Ligne 2", "Maintenance"],
    validated: true,
    isDemo: true,
  },
  {
    id: "rx-4",
    cat: "manut",
    title: "Plier les genoux, garder le dos droit",
    body: "Pour soulever une charge ou un pack, gardez le dos droit et poussez avec les jambes sans pivoter le buste.",
    zones: ["exp", "emb", "fro"],
    postes: ["Expédition", "Quai", "Ligne 2", "Chambre froide"],
    validated: true,
    isDemo: true,
  },
  {
    id: "rx-5",
    cat: "chim",
    title: "Lire l’étiquette avant manipulation",
    body: "Vérifiez le pictogramme de danger et portez gants et lunettes avant d’ouvrir un produit de nettoyage.",
    zones: ["emb", "mnt", "fro"],
    postes: ["Qualité", "Maintenance", "Ligne 2"],
    validated: true,
    isDemo: true,
  },
  {
    id: "rx-6",
    cat: "hygiene",
    title: "Poste dégagé, circulation sûre",
    body: "Rangez films plastiques, cartons et outils dès la fin de l’opération pour garder les allées libres.",
    zones: ["all"],
    postes: ["all"],
    validated: true,
    isDemo: true,
  },
];

function createSeedState(): AmaniqState {
  return {
    zone: "emb",
    activeWorkerId: "1042",
    stats: { checks: 42, conform: 38, weeklyPerf: 91 },
    zoneCompliance: { emb: 91, exp: 95, fro: 82, mnt: 88 },
    scores: {
      "1077": 240,
      "1042": 185,
      "1093": 140,
      "1108": 115,
      "1121": 90,
      "1134": 75,
    },
    fails: {
      "1042": { count: 3, byPpe: { casque: 2, gilet: 1 } },
      "1121": { count: 1, byPpe: { chaussures: 1 } },
    },
    formations: {
      "1077": { module: "gilet", score: 2, total: 2, at: "08:05" },
    },
    reports: [
      {
        id: "S-014",
        cat: "sol",
        zone: "emb",
        severity: "high",
        description: "Fuite d’eau détectée près du convoyeur B2.",
        at: "09:12",
        status: "open",
        byWorkerId: "1042",
        isDemo: true,
      },
      {
        id: "S-013",
        cat: "epi",
        zone: "fro",
        severity: "medium",
        description: "Paire de gants anti-coupure usée au poste froid.",
        at: "08:40",
        status: "progress",
        byWorkerId: "1134",
        isDemo: true,
      },
      {
        id: "S-012",
        cat: "elec",
        zone: "mnt",
        severity: "high",
        description: "Gaine de câble abîmée sur armoire secondaire.",
        at: "07:55",
        status: "done",
        byWorkerId: "1093",
        isDemo: true,
      },
    ],
    reflexeTips: INITIAL_REFLEXE_TIPS.map((t) => ({ ...t })),
    reflexeHistory: [
      {
        tipId: "rx-4",
        title: "Plier les genoux, garder le dos droit",
        cat: "manut",
        zone: "exp",
        date: "Hier",
      },
      {
        tipId: "rx-6",
        title: "Poste dégagé, circulation sûre",
        cat: "hygiene",
        zone: "emb",
        date: "Avant-hier",
      },
    ],
    reflexeAckByDate: {},
    reflexeQuizByDate: {},
    aiConfig: {
      threshold: 0.35,
      demoOutcome: "pass",
    },
    prefs: {
      reducedMotion: false,
      highContrast: false,
    },
    notifications: [
      {
        id: "n1",
        titleKey: "notifications.n1Title",
        descKey: "notifications.n1Desc",
        time: "09:42",
        severity: "warn",
        read: false,
      },
      {
        id: "n2",
        titleKey: "notifications.n2Title",
        descKey: "notifications.n2Desc",
        time: "09:12",
        severity: "alert",
        read: false,
      },
      {
        id: "n3",
        titleKey: "notifications.n3Title",
        descKey: "notifications.n3Desc",
        time: "08:15",
        severity: "info",
        read: true,
      },
    ],
    challengeProgress: 78,
    seq: 15,
  };
}

function loadState(): AmaniqState {
  if (typeof window === "undefined") return createSeedState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed = JSON.parse(raw) as Partial<AmaniqState>;
    return { ...createSeedState(), ...parsed };
  } catch {
    return createSeedState();
  }
}

type AmaniqContextValue = {
  state: AmaniqState;
  activeTab: PlatformTab;
  setActiveTab: (tab: PlatformTab) => void;
  activeWorker: Worker;
  activeZone: ZoneDef;
  setZone: (zone: ZoneId) => void;
  setActiveWorkerId: (workerId: string) => void;
  recordScanResult: (missingPpe: PpeKey | null) => { ptsEarned: number };
  submitRiskReport: (input: {
    cat: RiskCategory;
    zone: ZoneId;
    severity: SeverityLevel;
    description: string;
    photoDataUrl?: string;
  }) => RiskReport;
  updateReportStatus: (id: string, status: ReportStatus) => void;
  recordTrainingResult: (module: PpeKey, score: number, total: number, passed: boolean) => void;
  acknowledgeReflexe: (tip: ReflexeTip, dateKey: string) => void;
  answerReflexeQuiz: (dateKey: string, optionIdx: number, isCorrect: boolean) => void;
  upsertReflexeTip: (tip: ReflexeTip) => void;
  toggleReflexeTip: (id: string) => void;
  deleteReflexeTip: (id: string) => void;
  setAiConfig: (patch: Partial<AmaniqState["aiConfig"]>) => void;
  setPrefs: (patch: Partial<AmaniqState["prefs"]>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
};

const AmaniqContext = createContext<AmaniqContextValue | null>(null);

function nowHm() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function AmaniqProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AmaniqState>(() => loadState());
  const [activeTab, setActiveTab] = useState<PlatformTab>("home");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const activeWorker = WORKERS.find((w) => w.id === state.activeWorkerId) ?? WORKERS[0]!;
  const activeZone = ZONES.find((z) => z.id === state.zone) ?? ZONES[0]!;

  const setZone = useCallback((zone: ZoneId) => {
    setState((prev) => ({ ...prev, zone }));
  }, []);

  const setActiveWorkerId = useCallback((workerId: string) => {
    setState((prev) => ({ ...prev, activeWorkerId: workerId }));
  }, []);

  const recordScanResult = useCallback((missingPpe: PpeKey | null) => {
    let ptsEarned = 0;
    setState((prev) => {
      const wId = prev.activeWorkerId;
      const nextChecks = prev.stats.checks + 1;
      const nextConform = missingPpe ? prev.stats.conform : prev.stats.conform + 1;
      const nextScores = { ...prev.scores };
      const nextFails = { ...prev.fails };
      const nextReports = [...prev.reports];
      let nextSeq = prev.seq;

      if (missingPpe) {
        const curFail = nextFails[wId] ?? { count: 0, byPpe: {} };
        nextFails[wId] = {
          count: curFail.count + 1,
          byPpe: { ...curFail.byPpe, [missingPpe]: (curFail.byPpe[missingPpe] ?? 0) + 1 },
        };
        nextReports.unshift({
          id: `S-${String(nextSeq++).padStart(3, "0")}`,
          cat: "epi",
          zone: prev.zone,
          severity: "medium",
          description: `EPI (${missingPpe})`,
          at: nowHm(),
          status: "open",
          byWorkerId: wId,
          isDemo: false,
        });
      } else {
        ptsEarned = 40;
        nextScores[wId] = (nextScores[wId] ?? 0) + ptsEarned;
      }

      return {
        ...prev,
        stats: {
          ...prev.stats,
          checks: nextChecks,
          conform: nextConform,
        },
        scores: nextScores,
        fails: nextFails,
        reports: nextReports,
        challengeProgress: Math.min(100, prev.challengeProgress + (missingPpe ? 2 : 5)),
        seq: nextSeq,
      };
    });
    return { ptsEarned };
  }, []);

  const submitRiskReport = useCallback(
    (input: {
      cat: RiskCategory;
      zone: ZoneId;
      severity: SeverityLevel;
      description: string;
      photoDataUrl?: string;
    }) => {
      let created: RiskReport = {
        id: `S-${String(state.seq).padStart(3, "0")}`,
        cat: input.cat,
        zone: input.zone,
        severity: input.severity,
        description: input.description,
        ...(input.photoDataUrl ? { photoDataUrl: input.photoDataUrl } : {}),
        at: nowHm(),
        status: "open",
        byWorkerId: state.activeWorkerId,
        isDemo: false,
      };
      setState((prev) => {
        const id = `S-${String(prev.seq).padStart(3, "0")}`;
        created = { ...created, id };
        return {
          ...prev,
          seq: prev.seq + 1,
          reports: [created, ...prev.reports],
          scores: {
            ...prev.scores,
            [prev.activeWorkerId]: (prev.scores[prev.activeWorkerId] ?? 0) + 30,
          },
          challengeProgress: Math.min(100, prev.challengeProgress + 8),
        };
      });
      return created;
    },
    [state.activeWorkerId, state.seq],
  );

  const updateReportStatus = useCallback((id: string, status: ReportStatus) => {
    setState((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
  }, []);

  const recordTrainingResult = useCallback(
    (module: PpeKey, score: number, total: number, passed: boolean) => {
      if (!passed) return;
      setState((prev) => ({
        ...prev,
        formations: {
          ...prev.formations,
          [prev.activeWorkerId]: { module, score, total, at: nowHm() },
        },
        scores: {
          ...prev.scores,
          [prev.activeWorkerId]: (prev.scores[prev.activeWorkerId] ?? 0) + 50,
        },
      }));
    },
    [],
  );

  const acknowledgeReflexe = useCallback((tip: ReflexeTip, dateKey: string) => {
    setState((prev) => {
      const ackKey = `${dateKey}:${prev.activeWorkerId}:${prev.zone}`;
      if (prev.reflexeAckByDate[ackKey]) return prev;
      return {
        ...prev,
        reflexeAckByDate: { ...prev.reflexeAckByDate, [ackKey]: tip.id },
        reflexeHistory: [
          {
            tipId: tip.id,
            title: tip.title,
            cat: tip.cat,
            zone: prev.zone,
            date: nowHm(),
          },
          ...prev.reflexeHistory,
        ].slice(0, 20),
        scores: {
          ...prev.scores,
          [prev.activeWorkerId]: (prev.scores[prev.activeWorkerId] ?? 0) + 15,
        },
      };
    });
  }, []);

  const answerReflexeQuiz = useCallback((dateKey: string, optionIdx: number, isCorrect: boolean) => {
    setState((prev) => {
      if (prev.reflexeQuizByDate[dateKey] !== undefined) return prev;
      return {
        ...prev,
        reflexeQuizByDate: { ...prev.reflexeQuizByDate, [dateKey]: optionIdx },
        scores: isCorrect
          ? {
              ...prev.scores,
              [prev.activeWorkerId]: (prev.scores[prev.activeWorkerId] ?? 0) + 10,
            }
          : prev.scores,
      };
    });
  }, []);

  const upsertReflexeTip = useCallback((tip: ReflexeTip) => {
    setState((prev) => {
      const exists = prev.reflexeTips.some((t) => t.id === tip.id);
      const nextTips = exists
        ? prev.reflexeTips.map((t) => (t.id === tip.id ? tip : t))
        : [tip, ...prev.reflexeTips];
      return { ...prev, reflexeTips: nextTips };
    });
  }, []);

  const toggleReflexeTip = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      reflexeTips: prev.reflexeTips.map((t) =>
        t.id === id ? { ...t, validated: !t.validated } : t,
      ),
    }));
  }, []);

  const deleteReflexeTip = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      reflexeTips: prev.reflexeTips.filter((t) => t.id !== id),
    }));
  }, []);

  const setAiConfig = useCallback((patch: Partial<AmaniqState["aiConfig"]>) => {
    setState((prev) => ({ ...prev, aiConfig: { ...prev.aiConfig, ...patch } }));
  }, []);

  const setPrefs = useCallback((patch: Partial<AmaniqState["prefs"]>) => {
    setState((prev) => ({ ...prev, prefs: { ...prev.prefs, ...patch } }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(createSeedState());
  }, []);

  return (
    <AmaniqContext.Provider
      value={{
        state,
        activeTab,
        setActiveTab,
        activeWorker,
        activeZone,
        setZone,
        setActiveWorkerId,
        recordScanResult,
        submitRiskReport,
        updateReportStatus,
        recordTrainingResult,
        acknowledgeReflexe,
        answerReflexeQuiz,
        upsertReflexeTip,
        toggleReflexeTip,
        deleteReflexeTip,
        setAiConfig,
        setPrefs,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AmaniqContext.Provider>
  );
}

export function useAmaniq() {
  const ctx = useContext(AmaniqContext);
  if (!ctx) throw new Error("useAmaniq must be used inside AmaniqProvider");
  return ctx;
}
