import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/content";

export function FaqPreviewSection() {
  return (
    <section className="relative bg-ep-navy py-24 sm:py-32">
      <Container className="max-w-4xl">
        <SectionHeading
          eyebrow="Good to Know"
          title="Frequently Asked"
          goldWord="Questions"
        />

        <Accordion type="single" collapsible className="mt-14 space-y-4">
          {faqs.slice(0, 5).map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-8 text-center text-sm text-ep-mist">
          Have another question?{" "}
          <Link href="/faqs" className="font-semibold text-ep-gold-pale">
            View the full FAQ
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-ep-gold-pale">
            contact our team
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
