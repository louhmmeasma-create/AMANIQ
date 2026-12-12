import * as React from "react";

/**
 * Traduction du tableau de bord React de la borne.
 *
 * Les textes restent écrits en français dans les composants : ils passent par
 * le dictionnaire de `public/safe/i18n.js` (window.SafeI18n), comme le reste de
 * la borne. Un changement de langue déclenche un nouveau rendu.
 */

type SafeI18n = {
  lang?: string;
  t?: (text: string) => string;
  locale?: () => string;
};

export type KioskLang = "fr" | "en" | "ar";

function api(): SafeI18n | undefined {
  return typeof window === "undefined" ? undefined : (window as unknown as { SafeI18n?: SafeI18n }).SafeI18n;
}

export function kioskLang(): KioskLang {
  const value = api()?.lang;
  return value === "en" || value === "ar" ? value : "fr";
}

/** Traduit un texte français (ou une phrase avec {variables}). */
export function kt(text: string, vars?: Record<string, string | number>): string {
  const local = api();
  const base = local?.t ? local.t(text) : text;
  if (!vars) return base;
  return Object.entries(vars).reduce(
    (out, [key, value]) => out.split(`{${key}}`).join(String(value)),
    base || text,
  );
}

/** Langue des dates et des nombres : fr-FR, en-GB ou ar. */
export function kLocale(): string {
  return api()?.locale?.() ?? "fr-FR";
}

/** Re-rend le composant quand la borne change de langue. */
export function useKioskLang(): KioskLang {
  const [lang, setLang] = React.useState<KioskLang>(kioskLang);
  React.useEffect(() => {
    const update = () => setLang(kioskLang());
    document.addEventListener("amaniq:lang", update);
    return () => document.removeEventListener("amaniq:lang", update);
  }, []);
  return lang;
}
