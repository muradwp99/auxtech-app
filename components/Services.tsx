import Reveal from "./Reveal";

const services = [
  {
    n: "01",
    title: "Web & Product Design",
    desc: "UX research, UI design and design systems that turn complex problems into interfaces people love to use.",
    icon: (
      <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v2H8v-2h3v-2H5a2 2 0 0 1-2-2V5Zm2 0v10h14V5H5Z" />
    ),
  },
  {
    n: "02",
    title: "Web & Mobile Engineering",
    desc: "Production-grade apps with React, Next.js, React Native and Node — fast, accessible and built to last.",
    icon: (
      <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4Zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4Z" />
    ),
  },
  {
    n: "03",
    title: "AI & Automation",
    desc: "LLM-powered features, intelligent workflows and data pipelines that put automation to work for your team.",
    icon: (
      <path d="M12 2a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3h1a2 2 0 0 1 0 4h-1v3a2 2 0 0 1-2 2h-3v1a2 2 0 0 1-4 0v-1H7a2 2 0 0 1-2-2v-3H4a2 2 0 0 1 0-4h1V7a2 2 0 0 1 2-2h3V4a2 2 0 0 1 2-2Zm-2 7v6h4V9h-4Z" />
    ),
  },
  {
    n: "04",
    title: "Cloud & DevOps",
    desc: "Scalable infrastructure, CI/CD and observability on AWS, GCP and Vercel — ship daily with confidence.",
    icon: (
      <path d="M6 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4.5 4.5 0 0 1 18 18H6Z" />
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-bg py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent" /> What we do
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
            One team for the{" "}
            <span className="text-accent">entire product journey</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface/70">
                <div className="mb-8 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-bg-2 text-accent transition-colors group-hover:border-accent/50">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      {s.icon}
                    </svg>
                  </span>
                  <span className="font-display text-sm font-bold text-muted/60">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {s.desc}
                </p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0 opacity-0 transition-opacity group-hover:opacity-100" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
