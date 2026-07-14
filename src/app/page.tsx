import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { FeaturedEventsSection } from "@/components/sections/featured-events-section";
import { PackagesSection } from "@/components/sections/packages-section";

// Below-the-fold sections are code-split so first paint stays lean.
const TestimonialsSection = dynamic(() =>
  import("@/components/sections/testimonials-section").then((m) => m.TestimonialsSection)
);
const PartnersSection = dynamic(() =>
  import("@/components/sections/partners-section").then((m) => m.PartnersSection)
);
const BlogPreviewSection = dynamic(() =>
  import("@/components/sections/blog-preview-section").then((m) => m.BlogPreviewSection)
);
const FaqPreviewSection = dynamic(() =>
  import("@/components/sections/faq-preview-section").then((m) => m.FaqPreviewSection)
);
const CtaSection = dynamic(() =>
  import("@/components/sections/cta-section").then((m) => m.CtaSection)
);

export const metadata: Metadata = {
  title: "EVENT PRO | Premium Event Management Company",
  description:
    "Turning every celebration into an unforgettable experience. Weddings, corporate events, concerts, and 30+ event formats produced end to end across 50+ cities.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <FeaturedEventsSection />
      <PackagesSection />
      <TestimonialsSection />
      <PartnersSection />
      <BlogPreviewSection />
      <FaqPreviewSection />
      <CtaSection />
    </>
  );
}
