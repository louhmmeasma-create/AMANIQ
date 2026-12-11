import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { kioskMarkup } from "../lib/kiosk-markup";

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
    const w = window as unknown as { __safeCleanup?: () => void };
    let disposed = false;
    const s = document.createElement("script");
    s.src = "/safe/app.js";
    s.async = false;
    s.onload = () => {
      if (disposed) w.__safeCleanup?.();
    };
    document.body.appendChild(s);
    return () => {
      disposed = true;
      w.__safeCleanup?.();
      s.remove();
    };
  }, []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: kioskMarkup }} />;
}
