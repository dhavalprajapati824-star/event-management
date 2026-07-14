"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container, Badge } from "@/components/ui/primitives";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { EventCategory } from "@/types";

const categories: ("All" | EventCategory)[] = [
  "All",
  "Wedding",
  "Corporate",
  "Concert & Entertainment",
  "Social & Festive",
  "Institutional",
];

export function ServicesListing() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const visible =
    active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <>
      <section className="relative overflow-hidden bg-ep-navy pb-16 pt-40">
        <AuroraBackground />
        <Container className="relative text-center">
          <Badge>Our Services</Badge>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Thirty-Four Ways We Bring{" "}
            <span className="ep-gold-underline ep-text-gradient">Occasions to Life</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ep-mist sm:text-lg">
            Every service below is delivered by an in-house team — no
            outsourced guesswork, just one accountable production partner
            from concept to strike.
          </p>
        </Container>
      </section>

      <section className="relative bg-ep-navy pb-28">
        <Container>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "rounded-full border px-5 py-2 font-heading text-sm font-medium transition-colors",
                  active === cat
                    ? "border-ep-gold/60 bg-ep-gold/10 text-ep-gold-pale"
                    : "border-white/10 text-ep-mist hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-white/8 bg-ep-navy-panel/50 p-6 transition-all hover:-translate-y-1 hover:border-ep-gold/30"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-ep-purple to-ep-purple-glow">
                      <Icon className="h-5 w-5 text-white" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-white">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ep-mist">
                      {service.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ep-gold-pale">
                      View Details
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
