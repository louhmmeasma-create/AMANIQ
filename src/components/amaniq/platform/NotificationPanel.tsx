import { AlertTriangle, Bell, CheckCheck, Info, ShieldAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAmaniq } from "@/lib/amaniq-store";
import { cn } from "@/lib/utils";

export function NotificationPanel() {
  const { t } = useTranslation();
  const { state, markNotificationRead, markAllNotificationsRead } = useAmaniq();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("topbar.notifications")}
        aria-expanded={open}
        className="relative inline-flex size-10 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#102B50] transition-colors hover:bg-[#EAF3FF] cursor-pointer"
      >
        <Bell className="size-4.5" />
        {unreadCount > 0 && (
          <span className="absolute -end-0.5 -top-0.5 inline-flex size-4.5 items-center justify-center rounded-full bg-[#2463D3] text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute end-0 top-12 z-50 w-80 max-w-[90vw] rounded-[20px] border border-[#DCE6F5] bg-white p-4 shadow-[0_20px_48px_-12px_rgba(16,43,80,0.22)]">
          <div className="flex items-center justify-between border-b border-[#EAF3FF] pb-3">
            <h3 className="text-sm font-bold text-[#102B50]">{t("topbar.notifications")}</h3>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2463D3] hover:underline cursor-pointer"
              >
                <CheckCheck className="size-3.5" />
                {t("topbar.markAllRead")}
              </button>
            )}
          </div>

          <ul className="mt-2 max-h-72 space-y-2 overflow-y-auto">
            {state.notifications.length === 0 ? (
              <li className="py-6 text-center text-xs text-[#5B7294]">
                {t("topbar.noNotifications")}
              </li>
            ) : (
              state.notifications.map((n) => {
                const Icon =
                  n.severity === "alert"
                    ? ShieldAlert
                    : n.severity === "warn"
                      ? AlertTriangle
                      : Info;
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl p-2.5 text-start transition-colors cursor-pointer",
                        n.read ? "bg-[#F8FBFF]" : "bg-[#EAF3FF]/75 hover:bg-[#EAF3FF]",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg",
                          n.severity === "alert"
                            ? "bg-red-100 text-red-600"
                            : n.severity === "warn"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-blue-100 text-[#2463D3]",
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-bold text-[#102B50]">{t(n.titleKey)}</p>
                          <span className="shrink-0 text-[10px] text-[#5B7294]">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#5B7294]">{t(n.descKey)}</p>
                      </div>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
