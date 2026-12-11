import { useCallback, useEffect, useState } from "react";

export type AiDetection = {
  i: number;
  name: string;
  score: number;
  x: number;
  y: number;
  w: number;
  h: number;
};

type GlobalAi = {
  load: () => Promise<unknown>;
  detect: (
    src: HTMLVideoElement | HTMLImageElement,
    sw: number,
    sh: number,
    conf?: number,
  ) => Promise<AiDetection[] | null>;
  ready: boolean;
  NAMES: string[];
};

let loaderPromise: Promise<boolean> | null = null;

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = Array.from(document.querySelectorAll("script")).find((s) =>
      s.src.endsWith(src),
    );
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

async function ensureAiLoaded(): Promise<boolean> {
  const w = window as unknown as { AI?: GlobalAi };
  if (w.AI?.ready) return true;
  if (!loaderPromise) {
    loaderPromise = (async () => {
      await loadExternalScript("/camera/vendor/ai/ort.min.js");
      await loadExternalScript("/camera/detect-ai.js");
      if (!w.AI) return false;
      await w.AI.load();
      return Boolean(w.AI.ready);
    })().catch(() => {
      loaderPromise = null;
      return false;
    });
  }
  return loaderPromise;
}

export function usePpeAi() {
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    const ok = await ensureAiLoaded();
    setReady(ok);
    setLoading(false);
    if (!ok) setError(true);
    return ok;
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const detect = useCallback(
    async (
      src: HTMLVideoElement | HTMLImageElement,
      width: number,
      height: number,
      conf = 0.35,
    ): Promise<AiDetection[]> => {
      const w = window as unknown as { AI?: GlobalAi };
      if (!w.AI?.ready || !width || !height) return [];
      const res = await w.AI.detect(src, width, height, conf);
      return res ?? [];
    },
    [],
  );

  return { ready, loading, error, detect, reload: load };
}
