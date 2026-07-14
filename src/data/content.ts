import {
  Award,
  Clock,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Timer,
  Wrench,
} from "lucide-react";
import type {
  FeaturedEvent,
  PackageTier,
  Testimonial,
  StatItem,
  WhyChooseUsItem,
  FaqItem,
  TeamMember,
  BlogPost,
} from "@/types";

export const whyChooseUs: WhyChooseUsItem[] = [
  { title: "12+ Years Experience", description: "Over a decade producing events that get talked about long after the lights come down.", icon: Award },
  { title: "Professional Team", description: "Planners, designers, and technicians who've run 1,000+ events between them.", icon: HeartHandshake },
  { title: "Affordable Pricing", description: "Transparent packages built around your budget, never the other way around.", icon: ShieldCheck },
  { title: "Creative Ideas", description: "Every event starts from a concept, not a catalogue — nothing feels off the shelf.", icon: Lightbulb },
  { title: "24x7 Support", description: "A dedicated coordinator on call from first meeting to final send-off.", icon: Clock },
  { title: "Latest Equipment", description: "In-house LED, sound, and lighting inventory maintained to broadcast standard.", icon: Wrench },
  { title: "On-Time, Every Time", description: "Run-of-show precision — our production teams hit every cue on the minute.", icon: Timer },
  { title: "100% Satisfaction", description: "Post-event reviews built into every contract, because we measure success after, not just before.", icon: Sparkles },
];

export const stats: StatItem[] = [
  { label: "Events Delivered", value: 1000, suffix: "+" },
  { label: "Happy Clients", value: 500, suffix: "+" },
  { label: "Cities Covered", value: 50, suffix: "+" },
  { label: "Corporate Clients", value: 100, suffix: "+" },
];

export const featuredEvents: FeaturedEvent[] = [
  { id: "fe-1", title: "Kavya & Arjun's Udaipur Wedding", category: "Wedding", location: "Udaipur, Rajasthan", image: "/images/events/wedding-1.jpg", guests: 450, year: 2025 },
  { id: "fe-2", title: "Nova Tech Product Launch", category: "Corporate", location: "Bengaluru", image: "/images/events/product-launch.jpg", guests: 300, year: 2025 },
  { id: "fe-3", title: "Diaspora Music Festival", category: "Concert & Entertainment", location: "Ahmedabad", image: "/images/events/concert.jpg", guests: 5000, year: 2024 },
  { id: "fe-4", title: "Navratri Garba Grounds", category: "Concert & Entertainment", location: "Ahmedabad", image: "/images/events/garba.jpg", guests: 3000, year: 2024 },
  { id: "fe-5", title: "Meridian Industries Annual Gala", category: "Corporate", location: "Mumbai", image: "/images/events/gala.jpg", guests: 600, year: 2025 },
  { id: "fe-6", title: "Riverside Baby Shower", category: "Social & Festive", location: "Surat", image: "/images/events/baby-shower.jpg", guests: 80, year: 2025 },
];

export const packages: PackageTier[] = [
  {
    id: "silver",
    name: "Silver",
    tagline: "Elegant essentials for intimate gatherings",
    price: "₹1,50,000",
    priceNote: "starting price",
    features: [
      { label: "Venue decoration", included: true },
      { label: "Basic sound & lighting", included: true },
      { label: "Photography (4 hrs)", included: true },
      { label: "Event coordinator", included: true },
      { label: "Catering management", included: false },
      { label: "LED wall & staging", included: false },
      { label: "Artist booking", included: false },
    ],
  },
  {
    id: "gold",
    name: "Gold",
    tagline: "Our most-booked full-service production",
    price: "₹4,50,000",
    priceNote: "starting price",
    highlighted: true,
    features: [
      { label: "Premium venue decoration", included: true },
      { label: "Professional sound & lighting", included: true },
      { label: "Photography + videography", included: true },
      { label: "Dedicated event coordinator", included: true },
      { label: "Catering management", included: true },
      { label: "LED wall & staging", included: true },
      { label: "Artist booking", included: false },
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    tagline: "Large-scale productions, fully managed",
    price: "₹9,00,000",
    priceNote: "starting price",
    features: [
      { label: "Luxury décor & theming", included: true },
      { label: "Full AV production", included: true },
      { label: "Photography + cinematic film", included: true },
      { label: "On-ground production team", included: true },
      { label: "Multi-cuisine catering", included: true },
      { label: "LED wall & custom staging", included: true },
      { label: "Artist booking", included: true },
    ],
  },
  {
    id: "luxury",
    name: "Luxury",
    tagline: "Destination-grade, no detail overlooked",
    price: "Custom",
    priceNote: "quoted after consultation",
    features: [
      { label: "Bespoke design concept", included: true },
      { label: "Multi-day production", included: true },
      { label: "Full photo, film & drone coverage", included: true },
      { label: "Dedicated production crew", included: true },
      { label: "Celebrity chef catering", included: true },
      { label: "Full stage, LED & pyrotechnics", included: true },
      { label: "Celebrity / headline artist booking", included: true },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Kavya Mehta",
    role: "Bride",
    event: "Destination Wedding, Udaipur",
    quote:
      "EVENT PRO turned three days of chaos-in-the-making into the smoothest, most beautiful wedding we could have imagined. Every ritual felt considered.",
    rating: 5,
    avatar: "/images/testimonials/avatar-1.jpg",
  },
  {
    id: "t-2",
    name: "Rohan Shah",
    role: "Head of Marketing, Nova Tech",
    event: "Product Launch, Bengaluru",
    quote:
      "The reveal moment alone justified the entire budget. Precise cues, flawless AV, and a crew that anticipated problems before we saw them.",
    rating: 5,
    avatar: "/images/testimonials/avatar-2.jpg",
  },
  {
    id: "t-3",
    name: "Ananya Patel",
    role: "Parent",
    event: "5th Birthday Party, Ahmedabad",
    quote:
      "My daughter still talks about her 'castle party'. The decor team built something out of a Pinterest board that didn't even fully make sense yet.",
    rating: 5,
    avatar: "/images/testimonials/avatar-3.jpg",
  },
  {
    id: "t-4",
    name: "Meridian Industries",
    role: "Corporate Client",
    event: "Annual Gala, Mumbai",
    quote:
      "Six hundred guests, zero delays. EVENT PRO's coordination between catering, staging, and entertainment was the tightest we've seen in years.",
    rating: 5,
    avatar: "/images/testimonials/avatar-4.jpg",
  },
];

export const teamMembers: TeamMember[] = [
  { id: "tm-1", name: "Aditya Rao", role: "Founder & Creative Director", bio: "12+ years shaping event concepts from sketch to stage.", image: "/images/team/member-1.jpg" },
  { id: "tm-2", name: "Priya Nair", role: "Head of Operations", bio: "The reason every run-of-show finishes on the minute.", image: "/images/team/member-2.jpg" },
  { id: "tm-3", name: "Karan Verma", role: "Production & Technical Lead", bio: "Sound, lighting, and staging, engineered for scale.", image: "/images/team/member-3.jpg" },
  { id: "tm-4", name: "Sneha Iyer", role: "Lead Decor Designer", bio: "Turns mood boards into fully built environments.", image: "/images/team/member-4.jpg" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "10-trends-shaping-weddings-2026",
    title: "10 Trends Shaping Indian Weddings in 2026",
    excerpt: "From micro-weddings to immersive lighting design, here's what's changing on the mandap.",
    category: "Weddings",
    image: "/images/blog/post-1.jpg",
    date: "2026-03-14",
    readTime: "6 min read",
    author: "Aditya Rao",
  },
  {
    slug: "planning-flawless-product-launch",
    title: "How to Plan a Product Launch That Actually Lands",
    excerpt: "The run-of-show details that separate a forgettable launch from a headline moment.",
    category: "Corporate",
    image: "/images/blog/post-2.jpg",
    date: "2026-02-02",
    readTime: "5 min read",
    author: "Priya Nair",
  },
  {
    slug: "choosing-the-right-event-package",
    title: "Silver, Gold, or Platinum: Choosing the Right Package",
    excerpt: "A practical guide to matching your guest list and budget to the right tier.",
    category: "Planning",
    image: "/images/blog/post-3.jpg",
    date: "2026-01-18",
    readTime: "4 min read",
    author: "Karan Verma",
  },
];

export const faqs: FaqItem[] = [
  { question: "How far in advance should I book EVENT PRO?", answer: "For weddings and large corporate events, we recommend booking 4–6 months ahead. Birthdays and smaller gatherings can be arranged within 2–3 weeks.", category: "Booking" },
  { question: "Do you handle events outside your home city?", answer: "Yes — we regularly produce destination weddings and corporate events across 50+ cities, including full travel and on-ground crew logistics.", category: "Booking" },
  { question: "Can packages be customized?", answer: "Every package is a starting point. We tailor décor, catering, and entertainment line items to your guest count and budget during consultation.", category: "Packages" },
  { question: "What's included in the event coordinator's role?", answer: "Your coordinator manages vendor timelines, on-site logistics, and is your single point of contact from booking through the final send-off.", category: "Service" },
  { question: "Do you provide sound, lighting, and LED walls in-house?", answer: "Yes, we maintain our own inventory of line-array sound systems, moving-head lighting, and LED walls, maintained to broadcast standard.", category: "Production" },
  { question: "How do I request a quote?", answer: "Use the Book Event page to share your event type, date, and guest count — our team responds with a tailored quote within 24 hours.", category: "Booking" },
];

export const partners = [
  "Nova Tech", "Meridian Industries", "Aravali Resorts", "Silverline Hotels",
  "Bluewave Media", "Crimson Studios", "Northgate Group", "Solstice Events",
];
