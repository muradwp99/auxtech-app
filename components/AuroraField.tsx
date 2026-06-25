"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; r: number; vy: number; depth: number; a: number };

/**
 * Calm, premium background: soft gold particles drift upward and the whole
 * field gently parallaxes toward the cursor, while a soft glow follows the
 * mouse. No wires/electrons — just an ambient, mouse-reactive atmosphere.
 */
export default function AuroraField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts: P[] = [];
    // smoothed mouse (normalised -1..1) + glow position in px
    const m = { nx: 0, ny: 0, lnx: 0, lny: 0, gx: 0, gy: 0, active: false };

    function init() {
      const count = Math.min(90, Math.max(36, Math.floor((w * h) / 22000)));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 2.2,
        vy: 0.12 + Math.random() * 0.4,
        depth: 0.2 + Math.random() * 1, // parallax strength
        a: 0.15 + Math.random() * 0.5,
      }));
    }

    function resize() {
      const parent = canvas.parentElement!;
      const r = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      m.gx = w / 2;
      m.gy = h * 0.4;
      init();
    }

    let raf = 0;
    function step() {
      // ease mouse + glow
      m.lnx += (m.nx - m.lnx) * 0.06;
      m.lny += (m.ny - m.lny) * 0.06;
      const tgx = m.active ? (m.lnx * 0.5 + 0.5) * w : w / 2;
      const tgy = m.active ? (m.lny * 0.5 + 0.5) * h : h * 0.4;
      m.gx += (tgx - m.gx) * 0.06;
      m.gy += (tgy - m.gy) * 0.06;

      ctx.clearRect(0, 0, w, h);

      // glow that follows the cursor
      const g = ctx.createRadialGradient(m.gx, m.gy, 0, m.gx, m.gy, Math.max(w, h) * 0.5);
      g.addColorStop(0, "rgba(245,196,0,0.10)");
      g.addColorStop(0.4, "rgba(28,61,143,0.10)");
      g.addColorStop(1, "rgba(0,16,43,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // particles drift up + parallax toward cursor
      ctx.save();
      ctx.shadowColor = "rgba(245,196,0,0.8)";
      ctx.shadowBlur = 6;
      for (const p of parts) {
        p.y -= p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        const px = p.x + m.lnx * 26 * p.depth;
        const py = p.y + m.lny * 18 * p.depth;
        ctx.fillStyle = `rgba(255,221,95,${p.a})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      raf = requestAnimationFrame(step);
    }

    function onMove(e: MouseEvent) {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      m.active = x >= 0 && x <= w && y >= 0 && y <= h;
      m.nx = (x / w) * 2 - 1;
      m.ny = (y / h) * 2 - 1;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    if (!reduce) raf = requestAnimationFrame(step);
    else step();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
