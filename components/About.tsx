import Reveal from "./Reveal";

const points = [
  "Senior, product-minded engineers — no hand-offs to juniors",
  "Design and development under one roof, shipping in weekly sprints",
  "Transparent roadmaps, demos and Slack access to your whole team",
  "Modern stack: Next.js, React Native, TypeScript, AI & cloud-native",
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bg-2 py-28 md:py-36">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        {/* visual */}
        <Reveal>
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface">
              <div
                className="aspect-[4/5] w-full"
                style={{
                  backgroundImage: "url(/sequence/ezgif-frame-150.webp)",
                  backgroundSize: "120%",
                  backgroundPosition: "center 22%",
                  filter: "saturate(1.05) contrast(1.05) brightness(0.95)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,24,64,0) 35%, rgba(0,24,64,0.9) 100%), radial-gradient(60% 50% at 55% 35%, rgba(245,196,0,0.16), transparent 70%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs uppercase tracking-[0.3em] text-accent">
                  The Auxtech way
                </p>
                <p className="mt-2 font-display text-2xl font-bold">
                  Builders, not just coders.
                </p>
              </div>
            </div>
            <div className="absolute -right-4 top-8 hidden rounded-2xl border border-accent/40 bg-bg/90 px-5 py-4 backdrop-blur md:block">
              <div className="font-display text-3xl font-extrabold text-accent">
                6 wks
              </div>
              <div className="text-xs text-muted">idea → live MVP</div>
            </div>
          </div>
        </Reveal>

        {/* copy */}
        <Reveal delay={0.1}>
          <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent" /> Why Auxtech
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
            A partner that ships{" "}
            <span className="text-accent">like it&apos;s their own product</span>
          </h2>
          <p className="mt-6 max-w-lg text-muted">
            We&apos;re a tight-knit team of designers and engineers who care about
            outcomes, not hours. From discovery to launch, we move fast, stay
            transparent, and treat your roadmap like ours.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path
                      d="m5 12 4 4L19 6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-text/90">{p}</span>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="btn-accent mt-9 inline-flex rounded-full px-6 py-3 text-sm font-semibold"
          >
            Meet the team
          </a>
        </Reveal>
      </div>
    </section>
  );
}
