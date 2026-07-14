import * as React from "react";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}

export function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("ep-glass rounded-3xl", className)}>{children}</div>
  );
}

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-ep-gold/30 bg-ep-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ep-gold-pale font-heading",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  goldWord,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  goldWord?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
        {title}{" "}
        {goldWord && (
          <span className="ep-gold-underline ep-text-gradient">{goldWord}</span>
        )}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-ep-mist sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
