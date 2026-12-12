import { useEffect, useRef, type ElementType } from "react";

/**
 * Titre « taillé dans la soie » : le texte est dessiné sur un canvas puis redessiné
 * en fines bandes qui ondulent comme un tissu. Au survol / toucher, le tissu gonfle.
 */
export function MeshLettering({ text, as: Tag = "h2", className = "" }: { text: string; as?: ElementType; className?: string }) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cloth = document.createElement("canvas");
    let w = 0, h = 0, pad = 0, dpr = 1, raf = 0, visible = true;
    let px = 0, target = 0, force = 0;

    const build = () => {
      const style = getComputedStyle(host);
      const size = parseFloat(style.fontSize);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      pad = size * 0.28;
      w = host.offsetWidth;
      h = host.offsetHeight + pad * 2;
      for (const c of [canvas, cloth]) { c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); }
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.style.top = `${-pad}px`;
      const g = cloth.getContext("2d")!;
      g.scale(dpr, dpr);
      g.font = `800 ${size}px ${style.fontFamily}`;
      if ("letterSpacing" in g) g.letterSpacing = style.letterSpacing;
      g.textBaseline = "middle";
      const fill = g.createLinearGradient(0, pad, w, h - pad);
      fill.addColorStop(0, "#ffffff");
      fill.addColorStop(0.35, "#9fd8ff");
      fill.addColorStop(0.7, "#2f86f6");
      fill.addColorStop(1, "#bfe6ff");
      g.fillStyle = fill;
      g.fillText(text, 0, h / 2);
      // maillage fin, visible seulement sur les lettres
      g.globalCompositeOperation = "source-atop";
      g.strokeStyle = "rgba(10, 24, 60, 0.22)";
      g.lineWidth = 1;
      g.beginPath();
      for (let x = 0; x < w; x += 7) { g.moveTo(x, 0); g.lineTo(x, h); }
      for (let y = 0; y < h; y += 7) { g.moveTo(0, y); g.lineTo(w, y); }
      g.stroke();
    };

    const draw = (time: number) => {
      const t = reduced ? 0 : time / 1000;
      force += (target - force) * 0.07;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const step = 2 * dpr;
      const amp = pad * 0.22 * dpr;
      for (let x = 0; x < canvas.width; x += step) {
        const cx = x / dpr;
        const near = Math.exp(-(((cx - px) / (w * 0.14 + 1)) ** 2)) * force;
        const phase = cx * 0.018 - t * 1.7;
        const dy = Math.sin(phase) * amp * (1 + near * 1.6) + Math.sin(cx * 0.047 - t * 2.9) * amp * near;
        const stretch = 1 + near * 0.12;
        const dh = canvas.height * stretch;
        ctx.drawImage(cloth, x, 0, step, canvas.height, x, dy - (dh - canvas.height) / 2, step, dh);
      }
      // plis : lumière et ombre qui suivent la vague
      ctx.globalCompositeOperation = "source-atop";
      const period = (Math.PI * 2) / 0.018;
      const shift = ((t * 1.7) / 0.018) % period;
      for (let x = shift - period; x < w; x += period) {
        const shade = ctx.createLinearGradient(x * dpr, 0, (x + period) * dpr, 0);
        shade.addColorStop(0, "rgba(255,255,255,0.28)");
        shade.addColorStop(0.5, "rgba(8,20,56,0.34)");
        shade.addColorStop(1, "rgba(255,255,255,0.28)");
        ctx.fillStyle = shade;
        ctx.fillRect(x * dpr, 0, period * dpr, canvas.height);
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => { px = e.clientX - host.getBoundingClientRect().left; target = 1; if (reduced) target = 0; };
    const leave = () => { target = 0; };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);

    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(host);
    const ro = new ResizeObserver(() => { build(); draw(performance.now()); });
    let alive = true;
    document.fonts.load('800 100px "Sora"').catch(() => []).then(() => {
      if (!alive) return;
      ro.observe(host);
      build();
      host.classList.add("silk-ready");
      if (reduced) draw(0); else raf = requestAnimationFrame(loop);
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
    };
  }, [text]);

  return (
    <Tag ref={hostRef} className={`silk-title font-display ${className}`}>
      <span className="silk-text">{text}</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </Tag>
  );
}
