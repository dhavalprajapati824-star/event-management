import type { Metadata } from "next";
import { Outfit, Poppins, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingActions } from "@/components/layout/floating-actions";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://eventpro.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EVENT PRO | Premium Event Management Company",
    template: "%s | EVENT PRO",
  },
  description:
    "EVENT PRO designs and produces luxury weddings, corporate events, concerts, and celebrations across 50+ cities. Turning every celebration into an unforgettable experience.",
  keywords: [
    "event management company",
    "wedding planner",
    "destination wedding",
    "corporate event management",
    "event planning",
    "EVENT PRO",
  ],
  openGraph: {
    title: "EVENT PRO | Premium Event Management Company",
    description:
      "Turning every celebration into an unforgettable experience. Weddings, corporate events, concerts & more.",
    url: siteUrl,
    siteName: "EVENT PRO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EVENT PRO | Premium Event Management Company",
    description: "Turning every celebration into an unforgettable experience.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${poppins.variable} ${inter.variable} antialiased bg-ep-navy text-ep-ink font-body`}
      >
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
