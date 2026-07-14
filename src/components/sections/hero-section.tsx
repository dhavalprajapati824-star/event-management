"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, CalendarCheck, PhoneCall, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { stats } from "@/data/content";
import { useCountUp } from "@/hooks/use-count-up";

function MiniStat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: animated } = useCountUp(value);
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="text-center sm:text-left">
      <p className="font-display text-3xl font-bold text-white sm:text-4xl">
        {animated}
        {suffix}
      </p>
      <p className="mt-1 text-xs uppercase tracking-wider text-ep-mist">{label}</p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ep-navy pt-28 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-ep-navy-panel via-ep-navy to-ep-navy-deep" />
      <AuroraBackground />
      <div
        aria-hidden
        className="animate-float absolute right-[8%] top-[22%] hidden h-24 w-24 rounded-2xl border border-ep-gold/20 bg-ep-gold/5 backdrop-blur-sm lg:block"
      />
      <div
        aria-hidden
        className="animate-float-slow absolute left-[10%] top-[58%] hidden h-16 w-16 rounded-full border border-ep-purple-light/30 bg-ep-purple/10 backdrop-blur-sm lg:block"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-ep-gold/30 bg-ep-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ep-gold-pale font-heading"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Premium Event Production
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
            >
              Turning Every{" "}
              <span className="ep-text-gradient">Celebration</span> Into an
              Unforgettable Experience
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ep-mist sm:text-lg"
            >
              From intimate ceremonies to stadium-scale productions, EVENT PRO
              designs, builds, and runs events across weddings, corporate
              gatherings, concerts, and everything in between — trusted by
              500+ clients in 50+ cities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button size="lg" variant="gold" asChild>
                <Link href="/book-event">
                  <CalendarCheck className="h-5 w-5" />
                  Book Now
                </Link>
              </Button>
              <Button size="lg" variant="glass" asChild>
                <a href="tel:+919876543210">
                  <PhoneCall className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46 }}
              className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
            >
              {stats.map((s) => (
                <MiniStat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden aspect-[4/5] lg:block"
          >
            <div className="ep-glass absolute inset-0 rounded-[2.5rem] p-3">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-ep-purple/40 via-ep-navy-panel to-ep-navy">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(245,158,11,0.25),transparent_60%)]" />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-md">
                  <p className="font-heading text-sm font-semibold text-white">
                    Trusted by 500+ Clients
                  </p>
                  <p className="mt-1 text-xs text-ep-mist">
                    Weddings · Corporate · Concerts · Celebrations
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-ep-mist">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
