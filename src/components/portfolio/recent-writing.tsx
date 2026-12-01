import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Writing } from "@/types/portfolio";
import { SectionHeader } from "./experience";

interface RecentWritingProps {
  writings: Writing[];
  totalCount?: number;
  title?: string;
}

export function RecentWriting({
  writings,
  totalCount,
  title = "Writings",
}: RecentWritingProps) {
  const count = totalCount ?? writings.length;

  return (
    <section className="space-y-6">
      <SectionHeader
        index="03"
        title={title}
        right={
          <Link
            href="/writings"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span>All ({count})</span>
            <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        }
      />

      <div className="rounded-xl border border-border/80 bg-card/60 divide-y divide-border/70 overflow-hidden">
        {writings.map((writing, index) => (
          <Link
            key={writing.id}
            href={`/writings/${writing.id}`}
            className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 sm:py-4 hover:bg-accent/60 transition-colors group animate-fade-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-baseline gap-3.5 min-w-0">
              <span className="font-mono text-xs text-muted-foreground/70 shrink-0 tabular-nums">
                {String(count - index).padStart(2, "0")}
              </span>
              <span className="text-sm sm:text-[15px] font-medium text-foreground group-hover:text-primary transition-colors truncate">
                {writing.title}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {writing.readingTime && (
                <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
                  {writing.readingTime}
                </span>
              )}
              <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
