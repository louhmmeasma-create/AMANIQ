import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { ar } from "./locales/ar";
import { en } from "./locales/en";
import { fr } from "./locales/fr";

export type AppLanguage = "fr" | "en" | "ar";

export const LANG_STORAGE_KEY = "amaniq-language";
export const KIOSK_LANG_STORAGE_KEY = "amaniq-kiosk-language";

/**
 * Lit la langue initiale.
 *
 * Important :
 * - On ne lit QUE la clé de la landing page / application principale.
 * - On ignore volontairement `KIOSK_LANG_STORAGE_KEY` ici pour éviter qu'une
 *   ancienne langue du mode borne impose sa valeur à la page principale.
 * - Si aucune langue valide n'est trouvée, on retourne "fr".
 */
function readInitialLanguage(): AppLanguage {
  if (typeof window === "undefined") return "fr";

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);

    if (saved === "fr" || saved === "en" || saved === "ar") {
      return saved;
    }
  } catch {
    // Ignore les erreurs de stockage
  }

  return "fr";
}

export function applyDocumentLanguage(lang: AppLanguage) {
  if (typeof document === "undefined") return;

  const dir = lang === "ar" ? "rtl" : "ltr";

  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
}

const initialLng = readInitialLanguage();

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: initialLng,
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

/**
 * Change la langue de l'application.
 *
 * On enregistre la langue dans les deux clés pour garder la compatibilité
 * avec le mode borne, mais la lecture initiale ci-dessus ne lit que
 * `LANG_STORAGE_KEY`.
 */
export function setAppLanguage(lang: AppLanguage) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      window.localStorage.setItem(KIOSK_LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore les erreurs de stockage
    }
  }

  applyDocumentLanguage(lang);
  void i18n.changeLanguage(lang);
}

export default i18n;