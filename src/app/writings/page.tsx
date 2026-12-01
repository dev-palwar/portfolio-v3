import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writings } from "@/data/writings";
import { withReadingTimes } from "@/lib/writings";

export default async function WritingsPage() {
  const ordered = await withReadingTimes(writings.toReversed());
  const total = ordered.length;

  return (
    <div className="space-y-10">
      <header className="space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-portfolio-accent">
          Writings · {total}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] tracking-tight text-foreground">
          Notes, guides &amp; engineering.
        </h1>
        <p className="text-sm sm:text-base text-foreground-2 max-w-[58ch] pt-1">
          Practical write-ups on security, developer tooling, JavaScript
          patterns, and things learned while shipping.
        </p>
      </header>

      <div className="group/list divide-y divide-border/50 border-t border-border/50">
        {ordered.map((writing, index) => (
          <Link
            key={writing.id}
            href={`/writings/${writing.id}`}
            className="flex items-baseline justify-between gap-4 py-4 -mx-3 px-3 rounded-lg hover:bg-secondary/50 transition-all duration-200 group-hover/list:opacity-55 hover:!opacity-100 group"
          >
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-mono text-xs text-muted-foreground/60 shrink-0 tabular-nums">
                {String(total - index).padStart(2, "0")}
              </span>
              <span className="text-[15px] sm:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                {writing.title}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {writing.readingTime && (
                <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
                  {writing.readingTime}
                </span>
              )}
              <ArrowUpRight className="size-4 text-muted-foreground/70 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
