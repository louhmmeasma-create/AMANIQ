import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { setAppLanguage, type AppLanguage } from "@/i18n";
import { cn } from "@/lib/utils";

const LANGUAGES: { code: AppLanguage; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "ar", label: "AR" },
];

export function LanguageSwitcher({
  variant = "light",
  compact = false,
  className,
}: {
  variant?: "light" | "sidebar";
  compact?: boolean;
  className?: string;
}) {
  const { i18n } = useTranslation();
  const current = ((i18n.language || "fr").slice(0, 2) as AppLanguage) || "fr";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full p-1",
        variant === "sidebar"
          ? "border border-white/15 bg-white/10 backdrop-blur-md"
          : "border border-[#DCE6F5] bg-[#F3F7FC]",
        className,
      )}
      role="group"
      aria-label="Language selector"
    >
      {!compact && (
        <Globe
          className={cn(
            "ms-1.5 size-3.5 shrink-0",
            variant === "sidebar" ? "text-[#93C5FD]" : "text-[#2463D3]",
          )}
        />
      )}
      {LANGUAGES.map((l) => {
        const active = current === l.code;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setAppLanguage(l.code)}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer",
              active
                ? variant === "sidebar"
                  ? "bg-white text-[#102B50]"
                  : "bg-[#2463D3] text-white"
                : variant === "sidebar"
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-[#4A6587] hover:bg-[#EAF3FF] hover:text-[#102B50]",
            )}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
