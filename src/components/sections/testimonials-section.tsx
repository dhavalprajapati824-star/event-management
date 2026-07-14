"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { testimonials } from "@/data/content";

export function TestimonialsSection() {
  return (
    <section className="relative bg-ep-navy py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Client Love"
          title="Words From Events"
          goldWord="We're Proud Of"
        />

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-ep-mist">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-ep-gold text-ep-gold" />
            ))}
          </div>
          <span>4.9 average across 500+ Google reviews</span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-3xl border border-white/8 bg-ep-navy-panel/50 p-6"
            >
              <Quote className="h-7 w-7 text-ep-purple-light/60" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ep-ink">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-ep-gold text-ep-gold" />
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-ep-purple to-ep-gold font-heading text-sm font-bold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-ep-mist">{t.event}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
