import type { Metadata } from "next";
import { Container, Badge } from "@/components/ui/primitives";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { BookingForm } from "@/components/sections/booking-form";

export const metadata: Metadata = {
  title: "Book Event",
  description:
    "Start planning your event with EVENT PRO — tell us your event type, date, guest count, and vision in a quick 4-step form.",
};

export default function BookEventPage() {
  return (
    <section className="relative overflow-hidden bg-ep-navy pb-28 pt-40">
      <AuroraBackground />
      <Container className="relative">
        <div className="mb-14 text-center">
          <Badge>Book Your Event</Badge>
          <h1 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Let&rsquo;s Start Planning{" "}
            <span className="ep-gold-underline ep-text-gradient">Something Unforgettable</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-ep-mist sm:text-lg">
            Four quick steps. Our team responds with a tailored proposal within 24 hours.
          </p>
        </div>
        <BookingForm />
      </Container>
    </section>
  );
}
