import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useId, useMemo, useRef, useState } from "react";

export type ElasticMeshProps = {
  text?: string;
  src?: string;
  material?: "balloon" | "chrome" | "water";
  color?: string;
  inflate?: number;
  stiffness?: number;
  wobble?: number;
  theme?: "light" | "dark";
  className?: string;
  ariaLabel?: string;
};

type GlyphTransform = {
  y: number;
  rotate: number;
  skewX: number;
  scale: number;
};

/** Organic "m3wej" wavy profile inspired by expressive curved Algerian lettering. */
const M3WEJ_CURVE: GlyphTransform[] = [
  { y: 6, rotate: -9, skewX: -5, scale: 1.02 },
  { y: -9, rotate: 6, skewX: 4, scale: 1.06 },
  { y: 7, rotate: -6, skewX: -6, scale: 0.99 },
  { y: -8, rotate: 8, skewX: 5, scale: 1.05 },
  { y: 5, rotate: -10, skewX: -4, scale: 1.01 },
  { y: -4, rotate: 7, skewX: 6, scale: 1.04 },
];

function mixHex(hex: string, targetHex: string, ratio: number): string {
  const clean = (h: string) => h.replace("#", "").padEnd(6, "0");
  const a = clean(hex);
  const b = clean(targetHex);
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  const r = Math.round(ch(a, 0) * (1 - ratio) + ch(b, 0) * ratio);
  const g = Math.round(ch(a, 2) * (1 - ratio) + ch(b, 2) * ratio);
  const bl = Math.round(ch(a, 4) * (1 - ratio) + ch(b, 4) * ratio);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function ElasticMesh({
  text = "AMANIQ",
  src,
  material = "balloon",
  color = "#3b5bff",
  inflate = 1,
  stiffness = 0.5,
  wobble = 0.6,
  theme = "light",
  className = "",
  ariaLabel,
}: ElasticMeshProps) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ nx: number; ny: number; active: boolean }>({
    nx: 0.5,
    ny: 0.5,
    active: false,
  });
  const [pulseIndex, setPulseIndex] = useState<number | null>(null);

  const letters = useMemo(() => Array.from(text), [text]);
  const lightTint = useMemo(() => mixHex(color, "#bfe3ff", 0.55), [color]);
  const deepShade = useMemo(() => mixHex(color, "#0a1c4d", 0.52), [color]);
  const rimGlow = useMemo(() => mixHex(color, "#ffffff", 0.72), [color]);

  const springTransition = useMemo(
    () => ({
      type: "spring" as const,
      stiffness: Math.round(150 + stiffness * 260),
      damping: Math.max(5, Math.round(18 - wobble * 16)),
      mass: 0.72,
    }),
    [stiffness, wobble],
  );

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    setPointer({
      nx: (e.clientX - rect.left) / rect.width,
      ny: (e.clientY - rect.top) / rect.height,
      active: true,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setPointer({ nx: 0.5, ny: 0.5, active: false });
  }, []);

  const triggerSquish = useCallback((index: number) => {
    setPulseIndex(index);
    window.setTimeout(() => setPulseIndex((prev) => (prev === index ? null : prev)), 420);
  }, []);

  if (src) {
    return (
      <div ref={containerRef} className={`elastic-mesh-root ${className}`}>
        <motion.img
          src={src}
          alt={ariaLabel || text}
          className="h-full w-auto max-w-full object-contain drop-shadow-xl"
          whileHover={reduced ? {} : { scale: 1.06, rotate: -3 }}
          whileTap={reduced ? {} : { scale: 0.92, scaleX: 1.08 }}
          transition={springTransition}
        />
      </div>
    );
  }

  const filterId = `balloon-mesh-${uid}`;
  const warpFilterId = `m3wej-warp-${uid}`;
  const gradId = `balloon-grad-${uid}`;
  const isChrome = material === "chrome";

  return (
    <div
      ref={containerRef}
      onPointerMove={reduced ? undefined : handlePointerMove}
      onPointerLeave={reduced ? undefined : handlePointerLeave}
      className={`elastic-mesh-root relative inline-flex select-none items-center justify-center ${className}`}
      data-theme={theme}
    >
      {/* Shared SVG defs for 3D inflated balloon lighting & subtle organic m3wej curvature */}
      <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceAlpha" stdDeviation={3.2 * inflate} result="blur" />
            <feSpecularLighting
              in="blur"
              surfaceScale={5.5 * inflate}
              specularConstant={isChrome ? 1.5 : 1.15}
              specularExponent={isChrome ? 26 : 18}
              lightingColor="#ffffff"
              result="specOut"
            >
              <fePointLight x="-120" y="-180" z="240" />
            </feSpecularLighting>
            <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specClipped" />
            <feComposite
              in="SourceGraphic"
              in2="specClipped"
              operator="arithmetic"
              k1="0"
              k2="1"
              k3="0.92"
              k4="0"
              result="lit"
            />
            <feDropShadow dx="0" dy="10" stdDeviation="6" floodColor={deepShade} floodOpacity="0.28" />
          </filter>
          <filter id={warpFilterId} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.032" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <h1
        aria-label={ariaLabel || text}
        className="project-title elastic-m3wej-heading relative z-10 flex items-center justify-center gap-0.5 sm:gap-1.5"
        style={{ filter: reduced ? undefined : `url(#${warpFilterId})` }}
      >
        {letters.map((letter, index) => {
          const curve = M3WEJ_CURVE[index % M3WEJ_CURVE.length] ?? { y: 0, rotate: 0, skewX: 0, scale: 1 };
          const charNorm = letters.length > 1 ? index / (letters.length - 1) : 0.5;
          const dx = charNorm - pointer.nx;
          const dy = 0.5 - pointer.ny;
          const dist = Math.hypot(dx, dy);
          const influence = pointer.active ? Math.max(0, 1 - dist * 2.15) : 0;

          const isPulsing = pulseIndex === index;
          const neighborPulse =
            pulseIndex !== null && Math.abs(pulseIndex - index) === 1;

          const squishX = isPulsing
            ? 1.22
            : neighborPulse
              ? 0.92
              : 1 + influence * 0.16;
          const squishY = isPulsing
            ? 0.8
            : neighborPulse
              ? 1.09
              : 1 - influence * 0.11;
          const targetY =
            curve.y +
            (pointer.active ? (dx >= 0 ? -1 : 1) * influence * 10 - dy * influence * 22 : 0) +
            (isPulsing ? 8 : 0);
          const targetRotate =
            curve.rotate +
            (pointer.active ? dx * influence * 28 : 0) +
            (isPulsing ? (index % 2 === 0 ? -12 : 12) : 0);

          return (
            <motion.span
              key={`${letter}-${index}`}
              aria-hidden="true"
              onPointerDown={reduced ? undefined : () => triggerSquish(index)}
              className="elastic-m3wej-glyph relative inline-flex cursor-pointer items-center justify-center"
              initial={
                reduced
                  ? false
                  : {
                      opacity: 0,
                      y: curve.y + 24,
                      rotate: curve.rotate * 1.4,
                      scale: 0.72,
                    }
              }
              animate={
                reduced
                  ? {
                      opacity: 1,
                      y: curve.y,
                      rotate: curve.rotate,
                      skewX: curve.skewX,
                      scale: curve.scale,
                    }
                  : {
                      opacity: 1,
                      y: targetY,
                      rotate: targetRotate,
                      skewX: curve.skewX + influence * dx * 12,
                      scaleX: curve.scale * squishX,
                      scaleY: curve.scale * squishY,
                    }
              }
              whileHover={
                reduced
                  ? {}
                  : {
                      scaleX: curve.scale * 1.16,
                      scaleY: curve.scale * 0.88,
                      y: curve.y - 10,
                    }
              }
              transition={springTransition}
              style={{ transformOrigin: "center 55%" }}
            >
              <svg
                viewBox="0 0 110 128"
                className="h-[1.08em] w-[0.86em] overflow-visible"
                style={{ filter: `url(#${filterId})` }}
              >
                <defs>
                  <linearGradient id={`${gradId}-${index}`} x1="18%" y1="4%" x2="82%" y2="96%">
                    <stop offset="0%" stopColor={rimGlow} />
                    <stop offset="22%" stopColor={lightTint} />
                    <stop offset="56%" stopColor={color} />
                    <stop offset="100%" stopColor={deepShade} />
                  </linearGradient>
                </defs>
                {/* Soft inflated outer contour */}
                <text
                  x="55"
                  y="98"
                  textAnchor="middle"
                  fontFamily="var(--font-display)"
                  fontWeight="800"
                  fontSize="94"
                  fill={`url(#${gradId}-${index})`}
                  stroke={deepShade}
                  strokeOpacity="0.28"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                >
                  {letter}
                </text>
                {/* Glossy balloon highlight rim */}
                <text
                  x="53"
                  y="95"
                  textAnchor="middle"
                  fontFamily="var(--font-display)"
                  fontWeight="800"
                  fontSize="94"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.48"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                >
                  {letter}
                </text>
              </svg>
            </motion.span>
          );
        })}
      </h1>
    </div>
  );
}
