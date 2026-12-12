import { useEffect, useId, useRef } from "react";
import dropAsset from "@/assets/water-drop-blue.jpg.asset.json";

const BASE_SCALE = 16; // ondulation au repos (brise lente)
const TOUCH_SCALE = 54; // ondulation quand on survole / touche le titre

/**
 * Titre « taillé dans la soie » : lettres remplies par l'image de l'eau + maillage,
 * déformées en continu par un filtre SVG (ondulation lente) qui gonfle au survol / au toucher.
 */
export function MeshLettering({ text = "AMANIQ" }: { text?: string }) {
  const uid = useId().replace(/:/g, "");
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const targetRef = useRef(0);

  useEffect(() => {
    const turb = turbRef.current;
    const disp = dispRef.current;
    if (!turb || !disp) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      disp.setAttribute("scale", String(BASE_SCALE));
      return;
    }
    let raf = 0;
    let t = 0;
    let force = 0;
    const tick = () => {
      t += 0.0045;
      force += (targetRef.current - force) * 0.05;
      const fx = 0.0065 + Math.sin(t) * 0.0016;
      const fy = 0.013 + Math.cos(t * 0.8) * 0.0035;
      turb.setAttribute("baseFrequency", `${fx.toFixed(5)} ${fy.toFixed(5)}`);
      disp.setAttribute("scale", String(BASE_SCALE + force * (TOUCH_SCALE - BASE_SCALE)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const press = () => { targetRef.current = 1; };
  const release = () => { targetRef.current = 0; };

  return (
    <>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id={`silk-${uid}`} x="-6%" y="-14%" width="112%" height="128%" colorInterpolationFilters="sRGB">
            <feTurbulence ref={turbRef} type="fractalNoise" baseFrequency="0.0065 0.013" numOctaves={2} seed={7} result="noise" />
            <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="noise" scale={BASE_SCALE} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <h1
        className="mesh-title font-display"
        aria-label={text}
        style={{ filter: `url(#silk-${uid})` }}
        onPointerEnter={press}
        onPointerDown={press}
        onPointerLeave={release}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <span aria-hidden="true" className="mesh-fill" style={{ backgroundImage: `var(--mesh-gradient), url(${dropAsset.url})` }}>
          {text}
        </span>
        <span aria-hidden="true" className="mesh-lines">{text}</span>
      </h1>
    </>
  );
}
