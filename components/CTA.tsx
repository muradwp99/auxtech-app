import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="contact" className="relative bg-bg py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-surface to-bg-2 px-8 py-16 text-center md:px-16 md:py-24">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 0%, rgba(245,165,36,0.18), transparent 60%)",
              }}
            />
            <div className="relative">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">
                Let&apos;s build together
              </p>
              <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold leading-tight md:text-6xl">
                Got an idea? Let&apos;s make it{" "}
                <span className="text-accent glow-accent">real</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted">
                Tell us what you&apos;re building. We&apos;ll come back within 24
                hours with ideas, a rough timeline and how Auxtech can help.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#"
                  className="btn-accent w-full rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
                >
                  Start a project
                </a>
                <a
                  href="#"
                  className="pill w-full rounded-full px-7 py-3.5 text-sm font-semibold text-text sm:w-auto"
                >
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
