import { useEffect, useRef } from "react";

/** Texte qui défile le long d'une courbe qui se plie avec le défilement de la page. */
export function BendingMarquee({ text }: { text: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const textRef = useRef<SVGTextPathElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;
    let bend = 0;
    let raf = 0;
    let lastY = window.scrollY;
    const tick = () => {
      const y = window.scrollY;
      const velocity = y - lastY;
      lastY = y;
      bend += (Math.max(-120, Math.min(120, velocity * 4)) - bend) * 0.08;
      if (!reduced) offset = (offset - 0.06 - Math.abs(velocity) * 0.01) % 50;
      pathRef.current?.setAttribute("d", `M0,100 Q600,${100 + bend + 40} 1200,100`);
      textRef.current?.setAttribute("startOffset", `${offset}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const repeated = Array.from({ length: 8 }, () => text).join("   ✦   ");
  return (
    <svg viewBox="0 0 1200 220" className="w-full overflow-visible" aria-label={text} role="img">
      <path ref={pathRef} id="bending-path" d="M0,100 Q600,140 1200,100" fill="none" />
      <text className="marquee-text font-display">
        <textPath ref={textRef} href="#bending-path" startOffset="0%">{repeated}</textPath>
      </text>
    </svg>
  );
}
