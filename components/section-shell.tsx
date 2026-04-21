import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  children,
  className,
}: SectionShellProps) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-8 lg:py-24 ${className ?? ""}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-ocean/80">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-heading text-4xl leading-[1.05] text-ink sm:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-8 text-base leading-relaxed text-ink/80 sm:text-lg">
          {children}
        </Reveal>
      </div>
    </section>
  );
}
