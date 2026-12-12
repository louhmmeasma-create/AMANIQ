import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { kioskMarkup } from "../lib/kiosk-markup";
import { HomeDashboard } from "../components/amaniq/HomeDashboard";

export const Route = createFileRoute("/kiosk")({
  head: () => ({
    meta: [
      { title: "Démo Borne — AMANIQ" },
      { name: "description", content: "Borne tablette de signalement et de contrôle EPI AMANIQ." },
      { property: "og:title", content: "AMANIQ — Démonstration interactive" },
      { property: "og:description", content: "Borne tablette de signalement et de contrôle EPI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "theme-color", content: "#EFF6FF" },
      { name: "color-scheme", content: "light" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
    ],
    links: [
      { rel: "stylesheet", href: "/safe/styles.css" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    // Load the kiosk behavior after its markup is mounted; clean up on route exit.
    // i18n.js must load first: app.js reads window.SafeI18n for dates and labels.
    const w = window as unknown as { __safeCleanup?: () => void };
    let disposed = false;
    const scripts: HTMLScriptElement[] = [];

    const load = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.body.appendChild(s);
        scripts.push(s);
      });

    load("/safe/i18n.js")
      .then(() => load("/safe/app.js"))
      .then(() => {
        if (disposed) w.__safeCleanup?.();
      })
      .catch((error) => console.error(error));

    return () => {
      disposed = true;
      w.__safeCleanup?.();
      scripts.forEach((s) => s.remove());
    };
  }, []);
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: kioskMarkup }} />
      {/* les effets des enfants passent avant celui du parent : l'écoute est prête avant app.js */}
      <HomeDashboard />
    </>
  );
}
