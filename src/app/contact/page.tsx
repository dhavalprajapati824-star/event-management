import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container, Badge } from "@/components/ui/primitives";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with EVENT PRO — call, WhatsApp, email, or send us your event details directly.",
};

const contactCards = [
  { icon: MapPin, label: "Office", value: "SG Highway, Ahmedabad, Gujarat" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "hello@eventpro.example.com" },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-ep-navy pb-28 pt-40">
      <AuroraBackground />
      <Container className="relative">
        <div className="mb-14 text-center">
          <Badge>Get In Touch</Badge>
          <h1 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Let&rsquo;s Talk About{" "}
            <span className="ep-gold-underline ep-text-gradient">Your Event</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-ep-mist sm:text-lg">
            Reach us directly, or send your event details below.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c) => (
            <div key={c.label} className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 text-center">
              <c.icon className="mx-auto h-6 w-6 text-ep-gold" />
              <p className="mt-3 text-xs uppercase tracking-wider text-ep-mist">{c.label}</p>
              <p className="mt-1 font-heading text-sm font-semibold text-white">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <div className="overflow-hidden rounded-3xl border border-white/8">
            <iframe
              title="EVENT PRO office location"
              className="h-full min-h-[360px] w-full grayscale invert-[0.9]"
              src="https://www.google.com/maps?q=Ahmedabad,Gujarat&output=embed"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
