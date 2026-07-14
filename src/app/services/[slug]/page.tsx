import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircleQuestion,
} from "lucide-react";
import { Container, SectionHeading, Badge } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { services } from "@/data/services";
import { faqs } from "@/data/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
  };
}

const processSteps = [
  { title: "Discovery Call", description: "We learn your vision, guest count, and budget in a short consultation." },
  { title: "Concept & Proposal", description: "You receive a tailored design concept, timeline, and transparent pricing." },
  { title: "Production", description: "Our team builds, books, and coordinates every vendor and moving part." },
  { title: "Event Day", description: "On-ground crew runs the show so you can be a guest at your own event." },
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);
  const relevantFaqs = faqs.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-ep-navy pb-20 pt-40">
        <AuroraBackground />
        <Container className="relative">
          <Link
            href="/services"
            className="text-sm font-medium text-ep-mist hover:text-white"
          >
            ← All Services
          </Link>
          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Badge>{service.category}</Badge>
              <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                {service.name}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-ep-mist sm:text-lg">
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" variant="gold" asChild>
                  <Link href="/book-event">
                    <CalendarCheck className="h-5 w-5" />
                    Book This Service
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Ask a Question</Link>
                </Button>
              </div>
            </div>
            <div className="ep-glass flex h-40 w-40 shrink-0 items-center justify-center rounded-[2rem] lg:h-52 lg:w-52">
              <Icon className="h-16 w-16 text-ep-gold lg:h-20 lg:w-20" strokeWidth={1.4} />
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy-panel py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                What&rsquo;s Included
              </h2>
              <ul className="mt-6 space-y-4">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ep-gold" />
                    <span className="text-sm leading-relaxed text-ep-ink sm:text-base">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-white/8">
              <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-ep-purple/40 via-ep-navy-panel to-ep-navy">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_25%,rgba(245,158,11,0.28),transparent_60%)]" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy py-20">
        <Container>
          <SectionHeading eyebrow="How It Works" title="Our" goldWord="Process" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-white/8 bg-white/[0.02] p-6"
              >
                <span className="font-display text-3xl font-bold text-ep-gold/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ep-mist">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy-panel py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently Asked"
            goldWord="Questions"
          />
          <div className="mt-12 space-y-4">
            {relevantFaqs.map((faq) => (
              <div
                key={faq.question}
                className="flex gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-6"
              >
                <MessageCircleQuestion className="mt-0.5 h-5 w-5 shrink-0 text-ep-gold" />
                <div>
                  <p className="font-heading text-sm font-semibold text-white sm:text-base">
                    {faq.question}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ep-mist">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="relative bg-ep-navy py-20">
          <Container>
            <SectionHeading
              eyebrow="Related"
              title="More in"
              goldWord={service.category}
            />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((r) => {
                const RIcon = r.icon;
                return (
                  <Link
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="group flex flex-col rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition-colors hover:border-ep-gold/30"
                  >
                    <RIcon className="h-6 w-6 text-ep-gold" strokeWidth={1.8} />
                    <h3 className="mt-4 font-heading text-base font-semibold text-white">
                      {r.name}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ep-gold-pale">
                      View Details <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
