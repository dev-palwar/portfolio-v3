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
    <section className="space-y-4">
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

      <div className="group/list divide-y divide-border/45">
        {writings.map((writing, index) => (
          <Link
            key={writing.id}
            href={`/writings/${writing.id}`}
            className="flex items-baseline justify-between gap-4 py-3.5 -mx-2.5 px-2.5 rounded-lg hover:bg-secondary/50 transition-all duration-200 group-hover/list:opacity-55 hover:!opacity-100 group"
          >
            <div className="flex items-baseline gap-3 min-w-0">
              <span className="font-mono text-xs text-muted-foreground/60 shrink-0 tabular-nums">
                {String(count - index).padStart(2, "0")}
              </span>
              <span className="text-[15px] font-medium text-foreground group-hover:text-primary transition-colors truncate">
                {writing.title}
              </span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {writing.readingTime && (
                <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
                  {writing.readingTime}
                </span>
              )}
              <ArrowUpRight className="size-3.5 text-muted-foreground/70 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
