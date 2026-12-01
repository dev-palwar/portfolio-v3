"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Experience as ExperienceType } from "@/types/portfolio";
import { getTechLabel } from "@/components/reusables/RenderIcon";
import { cn } from "@/lib/utils";

interface ExpCardProps {
  exp: ExperienceType;
  isExpanded: boolean;
  onToggle: () => void;
  isCurrent?: boolean;
}

export function ExpCard({
  exp,
  isExpanded,
  onToggle,
  isCurrent = false,
}: ExpCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/80 bg-card/70 transition-colors duration-200",
        isExpanded ? "bg-card card-shadow" : "hover:bg-card"
      )}
    >
      {/* Header Row */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            {exp.logoUrl && (
              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={exp.company}
                className="size-10 rounded-xl border border-border/80 bg-white flex items-center justify-center overflow-hidden shrink-0 hover:scale-105 transition-transform"
              >
                <Image
                  src={exp.logoUrl}
                  alt={exp.company}
                  width={40}
                  height={40}
                  loading="eager"
                  className="object-cover w-full h-full"
                />
              </a>
            )}

            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-base font-semibold tracking-tight text-foreground hover:text-primary transition-colors group"
                >
                  <span>{exp.company}</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                {isCurrent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-[softPulse_2s_ease-in-out_infinite]" />
                    Present
                  </span>
                )}
              </div>

              <p className="text-sm text-foreground-2">{exp.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-2 gap-y-0.5 text-xs font-mono text-muted-foreground shrink-0 pl-[54px] sm:pl-0">
            <span>{exp.period}</span>
            <span className="sm:hidden text-border">·</span>
            <span className="text-[11px] text-muted-foreground/80">
              {exp.place}
            </span>
          </div>
        </div>

        {/* Tech stack pills + Expand toggle */}
        <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {exp.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-secondary/80 text-[11px] font-mono text-foreground-2"
              >
                {getTechLabel(tech)}
              </span>
            ))}
          </div>

          {exp.highlights.length > 0 && (
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors ml-auto"
            >
              <span>
                {isExpanded
                  ? "Hide highlights"
                  : `${exp.highlights.length} highlights`}
              </span>
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  isExpanded && "rotate-180"
                )}
              />
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Highlights */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <ul className="px-4 sm:px-5 pb-5 pt-1 space-y-2.5 border-t border-border/50">
            {exp.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-2 pt-2 first:pt-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 rounded-full bg-portfolio-accent/80 shrink-0"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
