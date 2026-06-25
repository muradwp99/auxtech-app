const CLIENTS = [
  "NEXUS",
  "ORBITAL",
  "FINOVA",
  "BYTEFORGE",
  "LUMEN",
  "QUANTLY",
  "NIMBUS",
  "HELIOSOFT",
  "ZENPAY",
  "NORTHWIND",
  "DATABLOOM",
  "VERTEXA",
];

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-12 pr-12"
    >
      {CLIENTS.map((c) => (
        <span key={c} className="flex items-center gap-12 whitespace-nowrap">
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-muted/70 transition-colors hover:text-cream md:text-sm">
            {c}
          </span>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        </span>
      ))}
    </div>
  );
}

export default function ClientMarquee() {
  return (
    <section className="border-b border-line bg-bg-2 py-4">
      <div
        className="marquee-pause relative flex overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="flex animate-marquee">
          <Row />
          <Row ariaHidden />
        </div>
      </div>
    </section>
  );
}
