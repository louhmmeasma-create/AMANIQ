import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { setAppLanguage, type AppLanguage } from "@/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type LanguageOption = {
  code: AppLanguage;
  label: string;
  flagUrl: string; // On utilise une URL d'image au lieu de l'emoji
};

const DEFAULT_LANGUAGE: LanguageOption = {
  code: "fr",
  label: "Français",
  flagUrl: "https://flagcdn.com/w40/fr.png",
};

const LANGUAGES: LanguageOption[] = [
  DEFAULT_LANGUAGE,
  { code: "en", label: "English", flagUrl: "https://flagcdn.com/w40/gb.png" },
  { code: "ar", label: "العربية", flagUrl: "https://flagcdn.com/w40/ma.png" },
];

export function LanguageSwitcher({
  variant = "light",
  className,
}: {
  variant?: "light" | "sidebar";
  className?: string;
}) {
  const { i18n, t } = useTranslation();

  const current = ((i18n.language || "fr").slice(0, 2) as AppLanguage) || "fr";

  const activeLanguage: LanguageOption =
    LANGUAGES.find((language) => language.code === current) ?? DEFAULT_LANGUAGE;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${t("settings.languageTitle")}: ${activeLanguage.label}`}
          title={t("settings.languageTitle")}
          className={cn(
            "inline-flex size-10 items-center justify-center overflow-hidden rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            variant === "sidebar"
              ? "border border-white/15 bg-white/10 text-white hover:bg-white/20"
              : "border border-[#DCE6F5] bg-[#F3F7FC] text-[#2463D3] hover:bg-[#EAF3FF]",
            className,
          )}
        >
          {/* On affiche l'image du drapeau */}
          <img
            src={activeLanguage.flagUrl}
            alt={activeLanguage.label}
            className="size-6 rounded-full object-cover shadow-sm"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-36">
        {LANGUAGES.map((language) => {
          const active = current === language.code;

          return (
            <DropdownMenuItem
              key={language.code}
              onSelect={() => setAppLanguage(language.code)}
              aria-current={active ? "true" : undefined}
              className="justify-between"
            >
              <span className="flex items-center gap-2">
                {/* On affiche l'image dans le menu déroulant aussi */}
                <img
                  src={language.flagUrl}
                  alt={language.label}
                  className="size-4 rounded-full object-cover"
                />
                {language.label}
              </span>

              {active && (
                <Check aria-hidden="true" className="size-4 text-primary" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}