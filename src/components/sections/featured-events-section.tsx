"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Users } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { featuredEvents } from "@/data/content";
import { cn } from "@/lib/utils";
import type { EventCategory } from "@/types";

const filters: ("All" | EventCategory)[] = [
  "All",
  "Wedding",
  "Corporate",
  "Concert & Entertainment",
  "Social & Festive",
];

export function FeaturedEventsSection() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible =
    active === "All"
      ? featuredEvents
      : featuredEvents.filter((e) => e.category === active);

  return (
    <section className="relative bg-ep-navy py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Featured Work"
          title="Recent Events We've"
          goldWord="Brought to Life"
          description="A glimpse at the productions our team has designed, built, and run across the country this year."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full border px-5 py-2 font-heading text-sm font-medium transition-colors",
                active === f
                  ? "border-ep-gold/60 bg-ep-gold/10 text-ep-gold-pale"
                  : "border-white/10 text-ep-mist hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group relative overflow-hidden rounded-3xl border border-white/8"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-ep-purple/50 via-ep-navy-panel to-ep-navy">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.3),transparent_55%)] transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {event.category}
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <h3 className="font-heading text-lg font-semibold leading-snug text-white">
                      {event.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-4 text-xs text-white/70">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        {event.guests.toLocaleString()} guests
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
