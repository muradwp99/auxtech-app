import Logo from "./Logo";

const groups = [
  {
    title: "Services",
    links: ["Product Design", "Web & Mobile", "AI & Automation", "Cloud & DevOps"],
  },
  {
    title: "Company",
    links: ["About", "Work", "Careers", "Blog"],
  },
  {
    title: "Resources",
    links: ["Case Studies", "Support", "Contact", "Privacy Policy"],
  },
];

export default function Footer() {
  return (
    <footer id="blog" className="border-t border-line bg-bg-2 pt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              A software agency designing and engineering web, mobile and AI
              products for ambitious teams. From idea to scale.
            </p>
            <div className="mt-6 flex gap-3">
              {["in", "X", "Gh"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="font-display text-sm font-bold">{g.title}</h4>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-text"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-7 text-xs text-muted md:flex-row">
          <p>© {new Date().getFullYear()} Auxtech. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
