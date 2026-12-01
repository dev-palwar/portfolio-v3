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
    <div className="py-1">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
        <div className="flex items-start gap-3.5 min-w-0">
          {exp.logoUrl && (
            <a
              href={exp.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={exp.company}
              className="size-9 rounded-lg bg-white flex items-center justify-center overflow-hidden shrink-0 ring-1 ring-black/5 dark:ring-white/10 hover:scale-105 transition-transform mt-0.5"
            >
              <Image
                src={exp.logoUrl}
                alt={exp.company}
                width={36}
                height={36}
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
                className="inline-flex items-center gap-1 text-[15px] sm:text-base font-medium tracking-tight text-foreground hover:text-primary transition-colors group"
              >
                <span>{exp.company}</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {isCurrent && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-[softPulse_2s_ease-in-out_infinite]" />
                  Present
                </span>
              )}
            </div>

            <p className="text-sm text-foreground-2">{exp.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-2 gap-y-0.5 text-xs font-mono text-muted-foreground shrink-0 pl-[50px] sm:pl-0">
          <span>{exp.period}</span>
          <span className="sm:hidden text-border">·</span>
          <span className="text-[11px] text-muted-foreground/75">
            {exp.place}
          </span>
        </div>
      </div>

      {/* Inline stack + Expand toggle */}
      <div className="mt-2.5 pl-[50px] flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11.5px] font-mono text-muted-foreground/80 leading-relaxed">
          {exp.techStack.map((t) => getTechLabel(t)).join(" · ")}
        </p>

        {exp.highlights.length > 0 && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            <span>
              {isExpanded ? "Hide" : `${exp.highlights.length} highlights`}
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

      {/* Collapsible Highlights */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out pl-[50px]",
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <ul className="pt-3 space-y-2">
            {exp.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-2"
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
