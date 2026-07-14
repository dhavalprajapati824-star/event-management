import { Container } from "@/components/ui/primitives";
import { partners } from "@/data/content";

export function PartnersSection() {
  const loop = [...partners, ...partners];
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-ep-navy-deep py-12">
      <Container>
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ep-mist">
          Trusted by leading brands &amp; venues
        </p>
      </Container>
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 gap-4 pr-4">
          {loop.map((name, i) => (
            <span
              key={i}
              className="flex items-center whitespace-nowrap rounded-full border border-white/8 bg-white/[0.02] px-6 py-3 font-heading text-sm font-medium text-white/60"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
