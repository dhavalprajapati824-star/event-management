"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { packages } from "@/data/content";
import { cn } from "@/lib/utils";

export function PackagesSection() {
  return (
    <section className="relative bg-ep-navy-panel py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Packages"
          title="A Tier for Every"
          goldWord="Scale of Celebration"
          description="Transparent starting prices. Every package is a starting point we tailor to your guest count and vision."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7",
                pkg.highlighted
                  ? "border-ep-gold/50 bg-gradient-to-b from-ep-purple/20 to-ep-navy-panel shadow-[0_20px_70px_-20px_rgba(245,158,11,0.35)]"
                  : "border-white/8 bg-white/[0.02]"
              )}
            >
              {pkg.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-ep-gold to-ep-gold-deep px-4 py-1 text-xs font-bold uppercase tracking-wider text-ep-navy">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading text-xl font-bold text-white">{pkg.name}</h3>
              <p className="mt-1.5 text-sm text-ep-mist">{pkg.tagline}</p>
              <div className="mt-6">
                <span className="font-display text-3xl font-bold text-white">{pkg.price}</span>
                <p className="mt-1 text-xs text-ep-mist">{pkg.priceNote}</p>
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f.label} className="flex items-start gap-2.5 text-sm">
                    {f.included ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ep-gold" />
                    ) : (
                      <Minus className="mt-0.5 h-4 w-4 shrink-0 text-white/25" />
                    )}
                    <span className={f.included ? "text-ep-ink" : "text-white/30 line-through"}>
                      {f.label}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={pkg.highlighted ? "gold" : "outline"}
                asChild
              >
                <Link href="/book-event">Choose {pkg.name}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
