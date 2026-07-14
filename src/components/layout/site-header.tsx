"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, PartyPopper, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { services } from "@/data/services";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const megaCategories = [
  "Wedding",
  "Corporate",
  "Concert & Entertainment",
  "Social & Festive",
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6",
            scrolled ? "ep-glass shadow-xl shadow-black/20" : "bg-transparent"
          )}
        >
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-ep-purple to-ep-gold">
              <PartyPopper className="h-5 w-5 text-white" strokeWidth={2.2} />
            </span>
            <span className="font-display text-xl font-bold tracking-wide text-white">
              EVENT<span className="text-ep-gold">PRO</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button className="flex items-center gap-1 rounded-full px-4 py-2 font-heading text-sm font-medium text-white/85 transition-colors hover:text-ep-gold-pale">
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
                      >
                        <div className="ep-glass grid grid-cols-2 gap-x-8 gap-y-4 rounded-2xl p-6 shadow-2xl shadow-black/40">
                          {megaCategories.map((cat) => (
                            <div key={cat}>
                              <p className="mb-2 font-heading text-xs font-semibold uppercase tracking-wider text-ep-gold-pale">
                                {cat}
                              </p>
                              <ul className="space-y-1.5">
                                {services
                                  .filter((s) => s.category === cat)
                                  .slice(0, 3)
                                  .map((s) => (
                                    <li key={s.slug}>
                                      <Link
                                        href={`/services/${s.slug}`}
                                        className="text-sm text-ep-mist transition-colors hover:text-white"
                                      >
                                        {s.name}
                                      </Link>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 font-heading text-sm font-medium text-white/85 transition-colors hover:text-ep-gold-pale"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="ghost" size="sm" asChild>
              <a href="tel:+919876543210">Call Now</a>
            </Button>
            <Button variant="gold" size="sm" asChild>
              <Link href="/book-event">Book Now</Link>
            </Button>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl text-white lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ep-navy-deep/98 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex h-full flex-col py-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-white">
                  EVENT<span className="text-ep-gold">PRO</span>
                </span>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="mt-10 flex flex-1 flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/5 py-4 font-heading text-lg font-medium text-white/90"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-3">
                <Button variant="outline" asChild>
                  <a href="tel:+919876543210">Call Now</a>
                </Button>
                <Button variant="gold" asChild>
                  <Link href="/book-event" onClick={() => setMobileOpen(false)}>
                    Book Your Event
                  </Link>
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
