"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type ContactValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>();

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-3xl border border-white/8 bg-white/[0.02] p-12 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-ep-gold to-ep-gold-deep">
          <Check className="h-8 w-8 text-ep-navy" strokeWidth={3} />
        </div>
        <h3 className="mt-5 font-heading text-xl font-semibold text-white">Message Sent</h3>
        <p className="mt-2 max-w-sm text-sm text-ep-mist">
          Thanks for reaching out — our team replies within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(() => setSent(true))}
      className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Name</label>
          <input
            {...register("name", { required: true })}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-400">Required field.</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Email</label>
          <input
            type="email"
            {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-400">Enter a valid email.</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Phone</label>
          <input
            type="tel"
            {...register("phone", { required: true })}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-400">Required field.</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Subject</label>
          <input
            {...register("subject", { required: true })}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
          />
          {errors.subject && <p className="mt-1.5 text-xs text-red-400">Required field.</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-white">Message</label>
          <textarea
            rows={5}
            {...register("message", { required: true })}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
          />
          {errors.message && <p className="mt-1.5 text-xs text-red-400">Required field.</p>}
        </div>
      </div>
      <Button type="submit" variant="gold" size="lg" className="mt-6 w-full sm:w-auto">
        <Send className="h-4 w-4" /> Send Message
      </Button>
    </form>
  );
}
