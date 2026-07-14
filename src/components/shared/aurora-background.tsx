import { cn } from "@/lib/utils";

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="animate-aurora absolute -left-1/4 top-[-10%] h-[42rem] w-[42rem] rounded-full bg-ep-purple/25 blur-[110px]" />
      <div
        className="animate-aurora absolute -right-1/4 bottom-[-15%] h-[38rem] w-[38rem] rounded-full bg-ep-gold/15 blur-[110px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="animate-aurora absolute left-1/3 top-1/3 h-72 w-72 rounded-full bg-ep-purple-light/10 blur-[100px]"
        style={{ animationDelay: "-11s" }}
      />
    </div>
  );
}
