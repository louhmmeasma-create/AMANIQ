import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export type ShaderWavesProps = {
  width?: string | number;
  height?: string | number;
  speed?: number;
  color1?: string;
  color2?: string;
  frequency?: number;
  intensity?: number;
  complexity?: number;
  opacity?: number;
  transparent?: boolean;
  className?: string;
};

function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0");
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  return [Number.isFinite(r) ? r : 0.17, Number.isFinite(g) ? g : 0.59, Number.isFinite(b) ? b : 1];
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform float u_frequency;
uniform float u_intensity;
uniform float u_complexity;
uniform float u_transparent;

float waveLayer(vec2 uv, float freq, float phase, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  vec2 rot = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);
  float w1 = sin(rot.x * freq + phase + sin(rot.y * freq * 0.7 - phase * 0.65));
  float w2 = cos(rot.y * freq * 1.15 - phase * 0.8 + sin(rot.x * freq * 0.55 + phase * 0.45));
  return (w1 + w2) * 0.5;
}

void main() {
  vec2 aspect = vec2(max(1.0, u_res.x) / max(1.0, u_res.y), 1.0);
  vec2 uv = (v_uv - 0.5) * aspect * (1.2 + u_frequency * 1.8);

  float t = u_time;
  float f = 2.4 + u_frequency * 3.0;
  float comp = clamp(u_complexity, 0.1, 1.0);

  float acc = 0.0;
  acc += waveLayer(uv, f * 0.85, t * 1.1, 0.35) * 0.55;
  acc += waveLayer(uv + vec2(0.4, -0.3), f * (1.25 + comp * 0.8), -t * 0.85, 1.15) * 0.35;
  acc += waveLayer(uv - vec2(0.25, 0.55), f * (1.85 + comp * 1.4), t * 1.35, -0.65) * (0.18 + comp * 0.18);

  float energy = clamp(0.5 + acc * 0.24 * u_intensity, 0.0, 1.0);
  float crest = pow(energy, 1.45);
  vec3 col = mix(u_color2, u_color1, crest);

  // Subtle luminous caustic sheen on wave peaks
  col += u_color1 * smoothstep(0.68, 1.0, crest) * 0.28;

  float alpha = u_transparent > 0.5 ? mix(0.62, 0.96, crest) : 1.0;
  gl_FragColor = vec4(col, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function ShaderWaves({
  width = "100%",
  height = "100%",
  speed = 0.2,
  color1 = "#2c96ff",
  color2 = "#0A0A0A",
  frequency = 0.5,
  intensity = 3,
  complexity = 0.5,
  opacity = 1,
  transparent = true,
  className = "",
}: ShaderWavesProps) {
  const reduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });

    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uColor1 = gl.getUniformLocation(program, "u_color1");
    const uColor2 = gl.getUniformLocation(program, "u_color2");
    const uFreq = gl.getUniformLocation(program, "u_frequency");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");
    const uComplexity = gl.getUniformLocation(program, "u_complexity");
    const uTransparent = gl.getUniformLocation(program, "u_transparent");

    const c1 = hexToRgbNorm(color1);
    const c2 = hexToRgbNorm(color2);
    gl.uniform3f(uColor1, c1[0], c1[1], c1[2]);
    gl.uniform3f(uColor2, c2[0], c2[1], c2[2]);
    gl.uniform1f(uFreq, frequency);
    gl.uniform1f(uIntensity, intensity);
    gl.uniform1f(uComplexity, complexity);
    gl.uniform1f(uTransparent, transparent ? 1.0 : 0.0);

    const updateSize = () => {
      const rect = wrapper.getBoundingClientRect();
      const isSmall = window.innerWidth < 768;
      const dpr = isSmall ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(wrapper);

    let rafId = 0;
    const start = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = ((now - start) / 1000) * speed * 3.2;
      gl.uniform1f(uTime, elapsed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [color1, color2, complexity, frequency, intensity, reduced, speed, transparent]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        width,
        height,
        opacity,
        background: `linear-gradient(180deg, ${color2} 0%, #102B50 55%, ${color1}33 100%)`,
      }}
    >
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
    </div>
  );
}
