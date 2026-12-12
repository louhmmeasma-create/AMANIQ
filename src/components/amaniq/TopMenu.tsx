import * as React from "react";
import { createPortal } from "react-dom";
import {
  Bell, ChevronDown, Flag, Gauge, LayoutDashboard, LayoutGrid, ScanLine, Settings, ShieldCheck,
  SlidersHorizontal, User, Zap, type LucideIcon,
} from "lucide-react";

import { goNav, priorityOf, priorityRank, type HomeData } from "./homeData";
import { kt, useKioskLang } from "./kioskText";

/* ==========================================================================
   Menu sombre du haut.
   Il se greffe sur la barre existante (.yt-topbar) et réutilise les boutons du
   menu latéral : aucune route, aucun gestionnaire existant n'est modifié.
   ========================================================================== */

const NAV_ICONS: Record<string, LucideIcon> = {
  idle: LayoutDashboard,
  scan: ScanLine,
  checkin: User,
  report: Flag,
  form: Zap,
  reflexe: ShieldCheck,
  dash: Gauge,
};

type NavEntry = { key: string; label: string; Icon: LucideIcon; active: boolean; el: HTMLElement };

function iconFor(el: HTMLElement): LucideIcon {
  const nav = el.dataset.nav;
  if (nav && NAV_ICONS[nav]) return NAV_ICONS[nav];
  if (el.id === "nav-demo") return Settings;
  const hint = `${el.id} ${el.getAttribute("href") ?? ""}`.toLowerCase();
  if (hint.includes("calib")) return SlidersHorizontal;
  return LayoutGrid;
}

/** Lit le menu latéral (libellés traduits, état actif) pour construire le menu du haut. */
function readSidebar(): NavEntry[] {
  const root = document.getElementById("yt-sidebar");
  if (!root) return [];
  return Array.from(root.querySelectorAll<HTMLElement>(".yt-item"))
    .filter((el) => {
      // le lien vers la landing page a déjà sa place dans la barre
      if (el.tagName !== "A") return true;
      try {
        return new URL(el.getAttribute("href") ?? "", window.location.href).pathname !== "/";
      } catch {
        return true;
      }
    })
    .map((el, i) => ({
      key: el.dataset.nav ?? (el.id || `item${i}`),
      label: (el.querySelector(".yt-lbl")?.textContent ?? el.textContent ?? "").trim(),
      Icon: iconFor(el),
      active: el.classList.contains("active"),
      el,
    }));
}

function useSidebarNav(): NavEntry[] {
  const [items, setItems] = React.useState<NavEntry[]>([]);
  React.useEffect(() => {
    let raf = 0;
    const sync = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setItems(readSidebar()));
    };
    sync();
    const root = document.getElementById("yt-sidebar");
    const mo = new MutationObserver(sync);
    if (root) mo.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"] });
    document.addEventListener("amaniq:lang", sync);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      document.removeEventListener("amaniq:lang", sync);
    };
  }, []);
  return items;
}

/** Crée (une seule fois) un conteneur dans la barre existante et le retire au démontage. */
function useHost(className: string, place: (topbar: Element, host: HTMLElement) => void): HTMLElement | null {
  const [host, setHost] = React.useState<HTMLElement | null>(null);
  React.useEffect(() => {
    const topbar = document.querySelector(".yt-topbar");
    if (!topbar) return;
    const el = document.createElement("div");
    el.className = className;
    place(topbar, el);
    setHost(el);
    return () => {
      el.remove();
      setHost(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [className]);
  return host;
}

/** Ouverture/fermeture d'un menu déroulant : clic extérieur et Échap. */
function usePopover() {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return { open, setOpen, ref };
}

function NavBar() {
  useKioskLang();
  const items = useSidebarNav();
  if (!items.length) return null;
  return (
    <nav className="amq-nav" aria-label={kt("Navigation principale")}>
      <ul>
        {items.map(({ key, label, Icon, active, el }) => (
          <li key={key}>
            <button
              type="button"
              className={`amq-nav-item${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
              aria-label={label}
              title={label}
              onClick={() => el.click()}
            >
              <Icon aria-hidden />
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Bell_({ data }: { data?: HomeData }) {
  useKioskLang();
  const { open, setOpen, ref } = usePopover();
  const alerts = (data?.recent ?? [])
    .filter((r) => r.status !== "Traité")
    .sort((a, b) => priorityRank(priorityOf(a)) - priorityRank(priorityOf(b)))
    .slice(0, 4);
  const count = (data?.recent ?? []).filter((r) => r.status === "À traiter").length;
  return (
    <div className="amq-pop-wrap" ref={ref}>
      <button
        type="button"
        className="amq-icon-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={kt("Notifications, {n} signalement à traiter", { n: count })}
        onClick={() => setOpen((v) => !v)}
      >
        <Bell aria-hidden />
        {count > 0 && <b className="amq-badge">{count}</b>}
      </button>
      {open && (
        <div className="amq-pop" role="region" aria-label={kt("Notifications")}>
          <strong>{kt("Alertes ouvertes")}</strong>
          {alerts.length === 0 ? (
            <p className="amq-pop-empty">{kt("Aucune alerte ouverte. Tout est sous contrôle.")}</p>
          ) : (
            <ul>
              {alerts.map((r) => {
                const p = priorityOf(r);
                return (
                  <li key={r.id}>
                    <i className={`amq-dot p-${p === "Critique" ? "crit" : p === "Élevé" ? "high" : p === "Moyen" ? "mid" : "low"}`} />
                    <span>
                      <b>{r.cat}</b>
                      <small>{kt(r.zone)} · {r.at} · {kt(p)}</small>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          <button type="button" className="amq-pop-link" onClick={() => { setOpen(false); goNav("dash"); }}>
            {kt("Ouvrir le pilotage HSE")}
          </button>
        </div>
      )}
    </div>
  );
}

function Profile({ data }: { data?: HomeData }) {
  useKioskLang();
  const { open, setOpen, ref } = usePopover();
  const name = data?.worker?.name ?? kt("Responsable HSE");
  const role = data?.worker ? data.worker.team || kt("Collaborateur") : kt("Pilotage sécurité");
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="amq-pop-wrap" ref={ref}>
      <button type="button" className="amq-profile" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span className="amq-avatar" aria-hidden>{initials}</span>
        <span className="amq-profile-txt"><b>{name}</b><small>{role}</small></span>
        <ChevronDown aria-hidden className="amq-chev" />
      </button>
      {open && (
        <div className="amq-pop amq-pop-right" role="region" aria-label={kt("Profil")}>
          <strong>{name}</strong>
          <p className="amq-pop-empty">{role}</p>
          <button type="button" className="amq-pop-link" onClick={() => { setOpen(false); goNav("checkin"); }}>
            {kt("Changer de collaborateur")}
          </button>
          <button type="button" className="amq-pop-link" onClick={() => { setOpen(false); document.getElementById("nav-demo")?.click(); }}>
            {kt("Réglages démo")}
          </button>
        </div>
      )}
    </div>
  );
}

export function TopMenu({ data }: { data?: HomeData }) {
  const navHost = useHost("amq-topmenu", (bar, host) => {
    const right = bar.querySelector(".yt-top-right");
    if (right) bar.insertBefore(host, right);
    else bar.appendChild(host);
  });
  const actHost = useHost("amq-top-actions", (bar, host) => {
    const right = bar.querySelector(".yt-top-right");
    if (right) right.prepend(host);
    else bar.appendChild(host);
  });
  return (
    <>
      {navHost && createPortal(<NavBar />, navHost)}
      {actHost && createPortal(<><Bell_ data={data} /><Profile data={data} /></>, actHost)}
    </>
  );
}
