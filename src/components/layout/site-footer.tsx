import Link from "next/link";
import { Mail, MapPin, Phone, PartyPopper } from "lucide-react";
import { Container } from "@/components/ui/primitives";

const socialIcons = [
  {
    label: "Facebook",
    path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z",
  },
  {
    label: "Instagram",
    path: "M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.5.5.87 1.02 1.15 1.72.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.72-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.72a4.9 4.9 0 0 1 1.72-1.15c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4Zm5.2-8.4a1.17 1.17 0 1 1 0-2.34 1.17 1.17 0 0 1 0 2.34Z",
  },
  {
    label: "LinkedIn",
    path: "M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.2 8.5h3.5V21H3.2V8.5Zm6.2 0h3.36v1.71h.05c.47-.87 1.6-1.79 3.3-1.79 3.53 0 4.18 2.28 4.18 5.25V21h-3.5v-6.6c0-1.57-.03-3.6-2.24-3.6-2.25 0-2.59 1.71-2.59 3.48V21H9.4V8.5Z",
  },
  {
    label: "YouTube",
    path: "M22 12s0-3.36-.43-4.98a2.83 2.83 0 0 0-2-2C17.97 4.6 12 4.6 12 4.6s-5.97 0-7.57.42a2.83 2.83 0 0 0-2 2C2 8.64 2 12 2 12s0 3.36.43 4.98a2.83 2.83 0 0 0 2 2c1.6.42 7.57.42 7.57.42s5.97 0 7.57-.42a2.83 2.83 0 0 0 2-2C22 15.36 22 12 22 12ZM10 15.5v-7l6 3.5-6 3.5Z",
  },
];

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Wedding Events", href: "/services/wedding-events" },
      { label: "Corporate Events", href: "/services/corporate-events" },
      { label: "Musical Concerts", href: "/services/musical-concert" },
      { label: "Decoration", href: "/services/decoration" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Packages", href: "/packages" },
      { label: "Gallery", href: "/gallery" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQs", href: "/faqs" },
      { label: "Book Event", href: "/book-event" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/5 bg-ep-navy-deep">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-ep-purple to-ep-gold">
                <PartyPopper className="h-5 w-5 text-white" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-bold text-white">
                EVENT<span className="text-ep-gold">PRO</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ep-mist">
              Turning every celebration into an unforgettable experience — weddings,
              corporate events, concerts, and everything in between, produced end to end.
            </p>
            <div className="mt-6 flex gap-3">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-ep-gold/50 hover:text-ep-gold-pale"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ep-mist transition-colors hover:text-ep-gold-pale"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-ep-gold" />
            <span className="text-sm text-ep-mist">SG Highway, Ahmedabad, Gujarat</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0 text-ep-gold" />
            <span className="text-sm text-ep-mist">+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 shrink-0 text-ep-gold" />
            <span className="text-sm text-ep-mist">hello@eventpro.example.com</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-ep-mist">
            © {new Date().getFullYear()} EVENT PRO. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-ep-mist">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
