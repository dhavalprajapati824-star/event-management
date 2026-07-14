import type { Metadata } from "next";
import { ServicesListing } from "@/components/sections/services-listing";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore all 34 event services from EVENT PRO — weddings, corporate events, concerts, décor, production, and more.",
};

export default function ServicesPage() {
  return <ServicesListing />;
}
