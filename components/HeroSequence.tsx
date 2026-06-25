"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AuroraField from "./AuroraField";

const TOTAL_FRAMES = 150;
const framePath = (n: number) =>
  `/sequence/ezgif-frame-${String(n).padStart(3, "0")}.webp`;

// Service "scenes" the hero cycles through while the cyborg rotates on scroll.
const SCENES = [
  {
    num: "01",
    eyebrow: "Discovery & Strategy",
    leftHead: "Strategy & Product Design",
    leftBody:
      "Product discovery, UX research and roadmaps that de-risk the build before a single line of code.",
    tags: ["User research", "Wireframing", "Design systems", "Prototypes"],
    icon: (
      <path d="M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5l-8-3Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    ),
  },
  {
    num: "02",
    eyebrow: "Design & Engineering",
    leftHead: "Web, Mobile & AI",
    leftBody:
      "Production-grade apps engineered with Next.js, React Native and modern AI — fast and built to last.",
    tags: ["Next.js", "React Native", "Node & APIs", "AI / LLM"],
    icon: (
      <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4Zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4Z" />
    ),
  },
  {
    num: "03",
    eyebrow: "Launch & Scale",
    leftHead: "Cloud, DevOps & Growth",
    leftBody:
      "CI/CD, observability and scalable infrastructure so you launch with confidence and grow without limits.",
    tags: ["AWS / GCP", "CI/CD", "Monitoring", "24/7 support"],
    icon: <path d="M6 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4.5 4.5 0 0 1 18 18H6Z" />,
  },
];

export default function HeroSequence() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sceneGuard = useRef(0);

  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeScene, setActiveScene] = useState(0); // 0 = intro, 1..3 = services

  // ---- frame loading + canvas rendering --------------------------------
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const SAMPLES = isMobile ? 42 : 60;
    const resizeOpts: ImageBitmapOptions | undefined = isMobile
      ? { resizeWidth: 1000, resizeQuality: "high" }
      : undefined;
    const dprCap = isMobile ? 2 : 1.75;

    const sourceFor = (i: number) =>
      Math.round((i / (SAMPLES - 1)) * (TOTAL_FRAMES - 1)) + 1;

    let frames: (ImageBitmap | null)[] = new Array(SAMPLES).fill(null);
    let killed = false;

    const s = { scrollFrame: 0, displayed: 0, progress: 0 };
    let dpr = Math.min(window.devicePixelRatio || 1, dprCap);

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }

    const SUBJECT_SCALE = isMobile ? 0.96 : 0.86;
    function drawCover(bmp: ImageBitmap) {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      const scale = Math.max(cw / bmp.width, ch / bmp.height) * SUBJECT_SCALE;
      const dw = bmp.width * scale;
      const dh = bmp.height * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2 + ch * 0.03;
      ctx.drawImage(bmp, dx, dy, dw, dh);
    }

    function pickFrame(f: number) {
      let idx = Math.round(f);
      if (idx < 0) idx = 0;
      if (idx > SAMPLES - 1) idx = SAMPLES - 1;
      if (frames[idx]) return frames[idx]!;
      for (let r = 1; r < SAMPLES; r++) {
        if (frames[idx - r]) return frames[idx - r]!;
        if (frames[idx + r]) return frames[idx + r]!;
      }
      return null;
    }

    let raf = 0;
    function render() {
      s.displayed += (s.scrollFrame - s.displayed) * 0.18;
      const bmp = pickFrame(s.displayed);
      if (bmp) drawCover(bmp);
      raf = requestAnimationFrame(render);
    }

    async function load() {
      resize();
      let loaded = 0;
      const order = Array.from({ length: SAMPLES }, (_, i) => i);
      const concurrency = 5;
      let cursor = 0;
      async function worker() {
        while (cursor < order.length && !killed) {
          const i = order[cursor++];
          try {
            const img = new Image();
            img.decoding = "async";
            img.src = framePath(sourceFor(i));
            await img.decode();
            frames[i] = await createImageBitmap(img, resizeOpts);
          } catch {
            /* skip */
          }
          loaded++;
          if (loaded === 1) {
            setReady(true);
            raf = requestAnimationFrame(render);
          }
          setProgress(Math.round((loaded / SAMPLES) * 100));
        }
      }
      await Promise.all(Array.from({ length: concurrency }, () => worker()));
    }
    load();

    const trigger = ScrollTrigger.create({
      trigger: wrap,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        s.progress = p;
        s.scrollFrame = p * (SAMPLES - 1);

        // keep the big word present but dim it once into the scenes
        if (heroOverlayRef.current)
          heroOverlayRef.current.style.opacity = String(
            1 - Math.min(p / 0.3, 1) * 0.6
          );

        if (glowRef.current)
          glowRef.current.style.opacity = String(
            Math.max(0, Math.min(1, (p - 0.55) / 0.4))
          );

        // which scene is active (intro -> 3 services)
        let idx = 0;
        if (p >= 0.66) idx = 3;
        else if (p >= 0.42) idx = 2;
        else if (p >= 0.16) idx = 1;
        if (idx !== sceneGuard.current) {
          sceneGuard.current = idx;
          setActiveScene(idx);
        }
      },
    });

    window.addEventListener("resize", resize);
    return () => {
      killed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      trigger.kill();
      frames.forEach((f) => f && f.close());
      frames = [];
    };
  }, []);

  // ---- intro reveal animation ------------------------------------------
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(introRef);
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(q(".rv-icon"), { y: 16, opacity: 0, duration: 0.5 })
        .from(q(".rv-eyebrow"), { y: 16, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(
          q(".rv-word"),
          { yPercent: 120, opacity: 0, duration: 1, stagger: 0.08, ease: "power4.out" },
          "-=0.25"
        )
        .from(q(".rv-sub"), { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(q(".rv-cta"), { y: 18, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.45")
        .from(q(".rv-stat"), { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.5");
    }, introRef);
    return () => ctx.revert();
  }, []);

  const titleLine1 = ["We", "build"];
  const titleLine2 = ["software", "that"];
  const titleLine3 = ["scales."];

  const sceneCls = (on: boolean) =>
    `absolute inset-0 transition-opacity duration-500 ${
      on ? "opacity-100" : "pointer-events-none opacity-0"
    }`;

  return (
    <section
      ref={wrapRef}
      id="home"
      className="relative h-[420vh] bg-bg"
      aria-label="Auxtech software agency hero"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden"
      >
        {/* backdrop */}
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 12%, rgba(28,61,143,0.45), transparent 60%), radial-gradient(70% 60% at 50% 78%, rgba(245,196,0,0.10), transparent 70%)",
          }}
        />
        <AuroraField />

        {/* giant background word */}
        <div
          ref={heroOverlayRef}
          className="pointer-events-none absolute inset-0 select-none"
        >
          <div className="absolute left-0 right-0 top-[32%] text-center md:top-[30%]">
            <div className="font-display font-extrabold leading-[0.82] tracking-tight text-cream/[0.06] text-[13vw] md:text-[9.5vw]">
              YOUR VISION
            </div>
            <div className="text-outline-soft font-display font-extrabold leading-[0.82] tracking-tight text-[13vw] md:text-[9.5vw]">
              DELIVERED
            </div>
          </div>
          <span className="absolute left-[6%] top-1/2 hidden h-20 w-[3px] -translate-y-1/2 bg-accent shadow-[0_0_18px_rgba(245,196,0,0.7)] md:block" />
          <span className="absolute right-[6%] top-[44%] hidden h-16 w-[3px] bg-accent/80 shadow-[0_0_18px_rgba(245,196,0,0.6)] md:block" />
        </div>

        {/* cyborg canvas (inset below navbar; wrapper stretches, canvas fills) */}
        <div className="absolute inset-x-0 bottom-0 top-[120px] md:top-[150px]">
          <canvas ref={canvasRef} className="h-full w-full" />
        </div>

        {/* neon glow behind front-facing face */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[62vh] w-[62vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(245,196,0,0.30), transparent 62%)",
            mixBlendMode: "screen",
          }}
        />

        {/* ============ SCENE 0 — intro ============ */}
        <div ref={introRef} className={sceneCls(activeScene === 0)}>
          {/* thumbnail */}
          <div className="absolute right-[10%] top-[20%] hidden h-24 w-24 rotate-3 overflow-hidden rounded-2xl border border-accent/40 bg-surface/60 backdrop-blur md:block">
            <div
              className="h-full w-full"
              style={{
                backgroundImage: `url(${framePath(150)})`,
                backgroundSize: "150%",
                backgroundPosition: "center 28%",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-bg/70 px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-accent">
              AI · Live
            </div>
          </div>

          {/* left: headline + sub + buttons */}
          <div className="absolute bottom-[9%] left-[6%] max-w-lg">
            <div className="rv-icon mb-5 flex gap-1.5">
              <span className="h-4 w-4 bg-accent" />
              <span className="h-4 w-4 bg-accent/40" />
              <span className="h-4 w-4 translate-y-3 bg-accent/70" />
            </div>
            <p className="rv-eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-cream/[0.03] px-3 py-1 text-xs uppercase tracking-[0.25em] text-accent backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Full-service software agency
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight md:text-6xl">
              {[titleLine1, titleLine2, titleLine3].map((line, li) => (
                <span key={li} className="block overflow-hidden">
                  {line.map((w, wi) => (
                    <span
                      key={wi}
                      className={`rv-word mr-[0.26em] inline-block ${
                        w === "scales." ? "text-accent glow-accent" : ""
                      }`}
                    >
                      {w}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="rv-sub mt-5 max-w-md text-sm leading-relaxed text-muted">
              Auxtech designs and engineers web, mobile and AI products for
              ambitious teams —{" "}
              <span className="text-text">from first idea to global scale.</span>
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className={`btn-accent rounded-full px-6 py-3 text-sm font-semibold ${
                  activeScene === 0 ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                Start a project
              </a>
              <a
                href="#services"
                className={`btn-ghost rounded-full px-6 py-3 text-sm font-semibold ${
                  activeScene === 0 ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                See our work
              </a>
            </div>
          </div>

          {/* right: stats (fills the right side) */}
          <div className="absolute bottom-[9%] right-[6%] hidden flex-col items-end gap-6 text-right md:flex">
            {[
              { v: "240+", l: "Products shipped" },
              { v: "12+", l: "Years building" },
              { v: "98%", l: "Client retention" },
            ].map((st) => (
              <div key={st.l} className="rv-stat">
                <div className="font-display text-4xl font-extrabold text-accent">
                  {st.v}
                </div>
                <div className="mt-1 text-xs text-muted">{st.l}</div>
              </div>
            ))}
          </div>

          {/* scroll hint */}
          <div className="absolute bottom-[7%] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted lg:flex">
            <span>Scroll to explore</span>
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-line p-1">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-accent" />
            </span>
          </div>
        </div>

        {/* ============ SCENES 1..3 — services (no text over the cyborg) ============ */}
        {SCENES.map((sc, i) => {
          const on = activeScene === i + 1;
          return (
            <div key={sc.num} className={sceneCls(on)}>
              {/* left: icon + header + detail */}
              <div
                className={`absolute bottom-[10%] left-[6%] max-w-sm transition-all duration-500 ${
                  on ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                }`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      {sc.icon}
                    </svg>
                  </span>
                  <span className="font-display text-4xl font-extrabold text-accent/40">
                    {sc.num}
                  </span>
                </div>
                <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">
                  {sc.eyebrow}
                </p>
                <h3 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
                  {sc.leftHead}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {sc.leftBody}
                </p>
              </div>

              {/* right: header + icon + capability tags */}
              <div
                className={`absolute bottom-[10%] right-[6%] hidden max-w-[240px] flex-col items-end gap-2.5 transition-all duration-500 md:flex ${
                  on ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                }`}
              >
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-display text-sm font-bold text-cream">
                    What you get
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <path
                        d="m5 12 4 4L19 6"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                {sc.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line bg-cream/[0.03] px-4 py-1.5 text-xs text-text backdrop-blur"
                  >
                    {t}
                  </span>
                ))}
                {i === SCENES.length - 1 && (
                  <a
                    href="#contact"
                    className={`btn-accent mt-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
                      on ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    Build with Auxtech
                  </a>
                )}
              </div>
            </div>
          );
        })}

        {/* loader */}
        {!ready && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-bg">
            <div className="text-center">
              <div className="font-display text-2xl font-bold tracking-tight text-cream">
                Aux<span className="text-accent">tech</span>
              </div>
              <div className="mt-4 h-[2px] w-48 overflow-hidden rounded bg-cream/10">
                <div
                  className="h-full bg-accent transition-[width] duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 text-xs tracking-[0.3em] text-muted">
                LOADING · {progress}%
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
