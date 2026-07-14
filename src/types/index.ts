import type { LucideIcon } from "lucide-react";

export type EventCategory =
  | "Wedding"
  | "Corporate"
  | "Concert & Entertainment"
  | "Social & Festive"
  | "Institutional";

export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  category: EventCategory;
  image: string;
  features: string[];
}

export interface FeaturedEvent {
  id: string;
  title: string;
  category: EventCategory;
  location: string;
  image: string;
  guests: number;
  year: number;
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  highlighted?: boolean;
  features: { label: string; included: boolean }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  event: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: LucideIcon;
}
