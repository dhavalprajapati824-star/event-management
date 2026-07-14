"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Cake,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Music,
  PartyPopper,
  Upload,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FormValues = {
  eventType: string;
  eventDate: string;
  guests: string;
  budget: string;
  venue: string;
  city: string;
  requirements: string;
  name: string;
  email: string;
  phone: string;
};

const eventTypes = [
  { value: "wedding", label: "Wedding", icon: Heart },
  { value: "corporate", label: "Corporate Event", icon: Building2 },
  { value: "birthday", label: "Birthday Party", icon: Cake },
  { value: "concert", label: "Concert / DJ Night", icon: Music },
  { value: "social", label: "Social Gathering", icon: PartyPopper },
  { value: "other", label: "Other", icon: Users },
];

const budgetRanges = [
  "Under ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000 – ₹10,00,000",
  "₹10,00,000+",
  "Not sure yet",
];

const steps = ["Event Type", "Date & Guests", "Venue & Details", "Contact & Submit"];

export function BookingForm() {
  const [step, setStep] = useState(0);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      eventType: "",
      eventDate: "",
      guests: "",
      budget: "",
      venue: "",
      city: "",
      requirements: "",
      name: "",
      email: "",
      phone: "",
    },
  });

  const eventType = watch("eventType");
  const budget = watch("budget");

  const fieldsByStep: (keyof FormValues)[][] = [
    ["eventType"],
    ["eventDate", "guests", "budget"],
    ["venue", "city"],
    ["name", "email", "phone"],
  ];

  const goNext = async () => {
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFileNames(Array.from(e.target.files).map((f) => f.name));
    }
  };

  const onSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="ep-glass mx-auto max-w-lg rounded-3xl p-10 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-ep-gold to-ep-gold-deep"
        >
          <Check className="h-10 w-10 text-ep-navy" strokeWidth={3} />
        </motion.div>
        <h2 className="mt-6 font-display text-2xl font-bold text-white">
          Request Received!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ep-mist">
          Thank you for reaching out. Our team will review your event details
          and get back to you with a tailored proposal within 24 hours.
        </p>
        <Button className="mt-8" variant="gold" onClick={() => { setSubmitted(false); setStep(0); }}>
          Submit Another Request
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress bar */}
      <div className="mb-10 flex items-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                i < step
                  ? "border-ep-gold bg-ep-gold text-ep-navy"
                  : i === step
                  ? "border-ep-gold text-ep-gold"
                  : "border-white/15 text-white/30"
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={cn(
                "hidden text-center text-[11px] font-medium sm:block",
                i <= step ? "text-white" : "text-white/30"
              )}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="ep-glass rounded-3xl p-6 sm:p-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-heading text-xl font-semibold text-white">
                What are you celebrating?
              </h2>
              <p className="mt-1 text-sm text-ep-mist">
                Choose the category that best fits your event.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {eventTypes.map((et) => {
                  const Icon = et.icon;
                  const active = eventType === et.value;
                  return (
                    <button
                      type="button"
                      key={et.value}
                      onClick={() => setValue("eventType", et.value, { shouldValidate: true })}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-2xl border p-5 text-center transition-colors",
                        active
                          ? "border-ep-gold/60 bg-ep-gold/10"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      )}
                    >
                      <Icon className={cn("h-6 w-6", active ? "text-ep-gold" : "text-ep-mist")} />
                      <span className={cn("text-xs font-medium", active ? "text-white" : "text-ep-mist")}>
                        {et.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <input type="hidden" {...register("eventType", { required: true })} />
              {errors.eventType && (
                <p className="mt-3 text-xs text-red-400">Please select an event type.</p>
              )}
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-heading text-xl font-semibold text-white">
                When, and how many guests?
              </h2>
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                  <Calendar className="h-4 w-4 text-ep-gold" /> Event Date
                </label>
                <input
                  type="date"
                  {...register("eventDate", { required: true })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
                />
                {errors.eventDate && (
                  <p className="mt-1.5 text-xs text-red-400">Please select a date.</p>
                )}
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                  <Users className="h-4 w-4 text-ep-gold" /> Expected Guests
                </label>
                <input
                  type="number"
                  min={1}
                  placeholder="e.g. 250"
                  {...register("guests", { required: true, min: 1 })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-ep-gold/60"
                />
                {errors.guests && (
                  <p className="mt-1.5 text-xs text-red-400">Please enter your expected guest count.</p>
                )}
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                  <Wallet className="h-4 w-4 text-ep-gold" /> Budget Range
                </label>
                <div className="flex flex-wrap gap-2">
                  {budgetRanges.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setValue("budget", b, { shouldValidate: true })}
                      className={cn(
                        "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                        budget === b
                          ? "border-ep-gold/60 bg-ep-gold/10 text-ep-gold-pale"
                          : "border-white/10 text-ep-mist hover:text-white"
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <input type="hidden" {...register("budget", { required: true })} />
                {errors.budget && (
                  <p className="mt-1.5 text-xs text-red-400">Please choose a budget range.</p>
                )}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-heading text-xl font-semibold text-white">
                Tell us about the venue
              </h2>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Venue Name (if known)</label>
                <input
                  type="text"
                  placeholder="e.g. The Grand Lawns, or 'not decided yet'"
                  {...register("venue", { required: true })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-ep-gold/60"
                />
                {errors.venue && (
                  <p className="mt-1.5 text-xs text-red-400">This field is required.</p>
                )}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">City</label>
                <input
                  type="text"
                  placeholder="e.g. Ahmedabad"
                  {...register("city", { required: true })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-ep-gold/60"
                />
                {errors.city && (
                  <p className="mt-1.5 text-xs text-red-400">Please tell us the city.</p>
                )}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Requirements &amp; Vision
                </label>
                <textarea
                  rows={4}
                  placeholder="Themes, must-haves, inspirations — anything that helps us understand your vision."
                  {...register("requirements")}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-ep-gold/60"
                />
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                  <Upload className="h-4 w-4 text-ep-gold" /> Reference Images (optional)
                </label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center transition-colors hover:border-ep-gold/40">
                  <Upload className="h-6 w-6 text-ep-mist" />
                  <span className="mt-2 text-xs text-ep-mist">
                    {fileNames.length > 0 ? `${fileNames.length} file(s) selected` : "Click to upload images"}
                  </span>
                  <input type="file" accept="image/*" multiple className="hidden" onChange={onFileChange} />
                </label>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-heading text-xl font-semibold text-white">
                Almost there — how do we reach you?
              </h2>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Full Name</label>
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">Please enter your name.</p>}
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white">Email</label>
                  <input
                    type="email"
                    {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">Enter a valid email address.</p>
                  )}
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-white">Phone</label>
                  <input
                    type="tel"
                    {...register("phone", { required: true, minLength: 8 })}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ep-gold/60"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-400">Enter a valid phone number.</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            onClick={goBack}
            className={cn(step === 0 && "invisible")}
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </Button>
          {step < steps.length - 1 ? (
            <Button type="button" variant="gold" onClick={goNext}>
              Continue <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" variant="gold">
              Submit Request <Check className="h-4 w-4" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
