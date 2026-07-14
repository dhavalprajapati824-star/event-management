"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { blogPosts } from "@/data/content";

export function BlogPreviewSection() {
  return (
    <section className="relative bg-ep-navy-panel py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="From the Journal"
            title="Ideas &amp; Insight"
            goldWord="For Your Next Event"
            className="mx-0 text-left"
          />
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-heading text-sm font-semibold text-ep-gold-pale"
          >
            View All Articles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-ep-purple/40 to-ep-navy">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(245,158,11,0.25),transparent_60%)] transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-semibold leading-snug text-white group-hover:text-ep-gold-pale">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ep-mist">{post.excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-xs text-ep-mist">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
