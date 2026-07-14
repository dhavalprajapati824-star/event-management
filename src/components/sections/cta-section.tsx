import Link from "next/link";
import { CalendarCheck, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/shared/aurora-background";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-ep-navy-deep py-24">
      <AuroraBackground className="opacity-70" />
      <Container className="relative">
        <div className="ep-glass mx-auto max-w-4xl rounded-[2.5rem] p-10 text-center sm:p-16">
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Plan an Event People{" "}
            <span className="ep-gold-underline ep-text-gradient">Won&rsquo;t Forget?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-ep-mist sm:text-lg">
            Share your date and vision — our team responds with a tailored plan within 24 hours.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" variant="gold" asChild>
              <Link href="/book-event">
                <CalendarCheck className="h-5 w-5" />
                Book Your Event
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:+919876543210">
                <PhoneCall className="h-5 w-5" />
                Speak to Our Team
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
