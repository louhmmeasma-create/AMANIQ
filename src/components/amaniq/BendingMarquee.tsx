import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";

export type MarqueeItem = { text: string; href?: string; label?: string; icon?: LucideIcon };

const GAP = 40;

/**
 * Bandeau qui défile le long d'une courbe. La courbe se plie davantage quand on fait défiler la page.
 * Les éléments avec `href` sont de vrais liens ; le bandeau s'arrête quand on pointe dessus.
 */
export function BendingMarquee({ items }: { items: MarqueeItem[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const copies = 4;

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const nodes = Array.from(box.querySelectorAll<HTMLElement>("[data-marquee]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0, bend = 0, speed = 1, raf = 0, paused = false;
    let lastY = window.scrollY;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const velocity = window.scrollY - lastY;
      lastY = window.scrollY;
      const width = box.offsetWidth;
      const depth = Math.min(110, width * 0.09);
      bend += (Math.max(-60, Math.min(60, velocity * 3)) - bend) * 0.08;
      speed += ((paused || reduced ? 0 : 1) - speed) * 0.12;
      offset += speed * (70 * dt + Math.abs(velocity) * 0.4);

      const widths = nodes.map((n) => n.offsetWidth + GAP);
      const total = widths.reduce((a, b) => a + b, 0) || 1;
      let cursor = 0;
      nodes.forEach((node, i) => {
        const half = widths[i]! / 2;
        let x = (cursor + half - offset) % total;
        if (x < -widths[i]!) x += total;
        cursor += widths[i]!;
        const u = x / width;
        const d = depth + bend;
        const y = 4 * d * u * (1 - u);
        const angle = Math.atan((4 * d * (1 - 2 * u)) / width);
        node.style.transform = `translate(${x - node.offsetWidth / 2}px, ${y}px) rotate(${angle}rad)`;
        node.style.visibility = "visible";
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const isLink = (t: EventTarget | null) => t instanceof Element && !!t.closest("a");
    const over = (e: Event) => { paused = isLink(e.target); };
    const out = () => { paused = false; };
    box.addEventListener("pointerover", over);
    box.addEventListener("pointerleave", out);
    box.addEventListener("focusin", over);
    box.addEventListener("focusout", out);
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointerover", over);
      box.removeEventListener("pointerleave", out);
      box.removeEventListener("focusin", over);
      box.removeEventListener("focusout", out);
    };
  }, []);

  return (
    <div ref={boxRef} className="bend-marquee">
      {Array.from({ length: copies }, (_, c) =>
        items.map((item, i) => {
          const Icon = item.icon;
          const key = `${c}-${i}`;
          return item.href ? (
            <a key={key} data-marquee href={item.href} target="_blank" rel="noreferrer" className="bend-item bend-link"
              tabIndex={c === 0 ? 0 : -1} aria-hidden={c === 0 ? undefined : true} aria-label={item.label}>
              {Icon && <span className="bend-icon"><Icon /></span>}
              <span>{item.text}</span>
            </a>
          ) : (
            <span key={key} data-marquee className="bend-item" aria-hidden={c === 0 ? undefined : true}>{item.text}</span>
          );
        }),
      )}
    </div>
  );
}
