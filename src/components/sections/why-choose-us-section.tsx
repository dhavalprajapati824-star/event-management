"use client";

import { motion } from "framer-motion";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { whyChooseUs } from "@/data/content";

export function WhyChooseUsSection() {
  return (
    <section className="relative bg-ep-navy-panel py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why EVENT PRO"
          title="Built On Precision,"
          goldWord="Chosen For Trust"
          description="Eight reasons clients rebook us for every celebration that matters after the first one."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-colors hover:border-ep-purple-light/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ep-gold/10 text-ep-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ep-mist">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
