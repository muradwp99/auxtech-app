import Reveal from "./Reveal";

const stats = [
  { v: "240+", l: "Products shipped" },
  { v: "12+", l: "Years building" },
  { v: "40+", l: "Engineers & designers" },
  { v: "98%", l: "Client retention" },
];

export default function Stats() {
  return (
    <section className="border-y border-line bg-bg py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 md:grid-cols-4 md:px-8">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.06} className="text-center md:text-left">
            <div className="font-display text-4xl font-extrabold text-accent md:text-5xl">
              {s.v}
            </div>
            <div className="mt-2 text-sm text-muted">{s.l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
