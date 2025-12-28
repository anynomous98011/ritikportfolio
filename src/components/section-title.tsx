import { cn } from "@/lib/utils";

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16 relative", className)}>
      {children}
      <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-full"></span>
    </h2>
  );
}
