import { cn } from "@/lib/utils";
import { MotionWrapper } from "./motion-wrapper";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("container mx-auto px-4 py-16 sm:py-24 scroll-mt-20", className)}>
      <MotionWrapper
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </MotionWrapper>
    </section>
  );
}
