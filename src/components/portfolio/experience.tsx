"use client";

import { useState } from "react";
import type { Experience as ExperienceType } from "@/types/portfolio";
import { ExpCard } from "@/components/reusables/exp-card";
import { cn } from "@/lib/utils";

interface ExperienceProps {
  experiences: ExperienceType[];
  title?: string;
}

export function Experience({
  experiences,
  title = "Experience",
}: ExperienceProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    experiences[0] ? [experiences[0].id] : []
  );

  const allExpanded = expandedIds.length === experiences.length;

  const toggleId = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : experiences.map((e) => e.id));
  };

  return (
    <section className="space-y-6">
      <SectionHeader
        index="01"
        title={title}
        right={
          <button
            type="button"
            onClick={toggleAll}
            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        }
      />

      <div className="relative space-y-4">
        {experiences.map((exp, index) => {
          const isCurrent =
            index === 0 || exp.period.toLowerCase().includes("present");

          return (
            <article
              key={exp.id}
              className="relative pl-5 sm:pl-7 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              {/* Timeline connector */}
              {index !== experiences.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[4px] top-6 -bottom-4 w-px bg-border"
                />
              )}

              {/* Timeline node */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-5 size-[9px] rounded-full border-2",
                  isCurrent
                    ? "border-portfolio-accent bg-portfolio-accent ring-4 ring-portfolio-accent-muted"
                    : "border-muted-foreground/50 bg-background"
                )}
              />

              <ExpCard
                exp={exp}
                isCurrent={isCurrent}
                isExpanded={expandedIds.includes(exp.id)}
                onToggle={() => toggleId(exp.id)}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function SectionHeader({
  index,
  title,
  right,
}: {
  index?: string;
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-border/80">
      <div className="flex items-baseline gap-2.5">
        {index && (
          <span className="font-mono text-xs text-portfolio-accent">
            {index}
          </span>
        )}
        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
