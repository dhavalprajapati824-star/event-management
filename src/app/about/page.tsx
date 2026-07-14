import type { Metadata } from "next";
import { Award, Eye, Target, ShieldCheck } from "lucide-react";
import { Container, SectionHeading, Badge } from "@/components/ui/primitives";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { teamMembers, stats } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind EVENT PRO — our mission, vision, milestones, and the team producing events across 50+ cities.",
};

const timeline = [
  { year: "2013", title: "Founded in Ahmedabad", description: "Started as a two-person décor studio serving local weddings." },
  { year: "2016", title: "First Corporate Contracts", description: "Expanded into product launches and conference production." },
  { year: "2019", title: "In-House Production Wing", description: "Brought sound, lighting, and LED wall inventory in-house." },
  { year: "2022", title: "50-City Footprint", description: "Crossed 50 cities served, including destination weddings abroad." },
  { year: "2026", title: "1,000+ Events Delivered", description: "Crossed 1,000 events with a 4.9-star average client rating." },
];

const certificates = [
  "ISO 9001:2015 Certified Event Management",
  "Registered Member, Event & Entertainment Management Association",
  "Certified Fire & Structural Safety Compliance Partner",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ep-navy pb-20 pt-40">
        <AuroraBackground />
        <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge>Our Story</Badge>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Twelve Years of Turning{" "}
              <span className="ep-gold-underline ep-text-gradient">Ideas Into Events</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ep-mist sm:text-lg">
              EVENT PRO began in 2013 as a two-person décor studio serving
              weddings around Ahmedabad. Today, we&rsquo;re a full-service
              production house — planning, staging, catering, and filming
              events across 50+ cities, from intimate engagements to
              stadium-scale concerts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ep-mist sm:text-lg">
              What hasn&rsquo;t changed is the standard: every event gets the same
              obsessive run-of-show discipline, whether it&rsquo;s 40 guests or 5,000.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="ep-glass rounded-2xl p-6 text-center">
                <p className="font-display text-3xl font-bold text-white">
                  {s.value}{s.suffix}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-ep-mist">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy-panel py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-7">
              <Target className="h-7 w-7 text-ep-gold" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-white">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-ep-mist">
                Deliver flawlessly produced events that reflect exactly what
                each client envisioned — on budget and on time, every time.
              </p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-7">
              <Eye className="h-7 w-7 text-ep-gold" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-white">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-ep-mist">
                To be the most trusted name in Indian event production —
                known as much for reliability as for creativity.
              </p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-7">
              <ShieldCheck className="h-7 w-7 text-ep-gold" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-white">Our Values</h3>
              <p className="mt-2 text-sm leading-relaxed text-ep-mist">
                Transparency in pricing, accountability on-site, and a bias
                toward solving problems before clients notice them.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Milestones" title="Our Journey So" goldWord="Far" />
          <div className="mt-14 space-y-8 border-l border-white/10 pl-8">
            {timeline.map((item) => (
              <div key={item.year} className="relative">
                <span className="absolute -left-[2.6rem] flex h-6 w-6 items-center justify-center rounded-full bg-ep-gold text-[10px] font-bold text-ep-navy">
                  •
                </span>
                <p className="font-heading text-sm font-bold uppercase tracking-wider text-ep-gold-pale">
                  {item.year}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ep-mist">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy-panel py-20">
        <Container>
          <SectionHeading eyebrow="The People Behind It" title="Meet the" goldWord="Team" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-ep-purple to-ep-gold font-display text-xl font-bold text-white">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-white">{member.name}</h3>
                <p className="text-xs uppercase tracking-wider text-ep-gold-pale">{member.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ep-mist">{member.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-ep-navy py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Credentials" title="Certifications &" goldWord="Compliance" />
          <div className="mt-10 space-y-4">
            {certificates.map((cert) => (
              <div key={cert} className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <Award className="h-6 w-6 shrink-0 text-ep-gold" />
                <span className="text-sm text-ep-ink sm:text-base">{cert}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
