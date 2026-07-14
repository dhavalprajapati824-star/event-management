"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { featuredServices } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="relative bg-ep-navy py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Every Occasion, One"
          goldWord="Production Standard"
          description="Thirty-plus event formats, one dedicated production discipline — from the first sketch to the final send-off."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-white/8 bg-ep-navy-panel/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-ep-gold/30 hover:shadow-[0_20px_60px_-20px_rgba(245,158,11,0.25)]"
              >
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-ep-purple/30 to-ep-gold/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-ep-purple to-ep-purple-glow shadow-lg shadow-ep-purple/30">
                  <Icon className="h-6 w-6 text-white" strokeWidth={1.8} />
                </div>
                <h3 className="relative mt-5 font-heading text-lg font-semibold text-white">
                  {service.name}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ep-mist">
                  {service.shortDescription}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ep-gold-pale transition-all group-hover:gap-2.5"
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-heading text-sm font-medium text-white transition-colors hover:border-ep-gold/50 hover:text-ep-gold-pale"
          >
            View All 34 Services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
