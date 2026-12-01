import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writings } from "@/data/writings";
import { withReadingTimes } from "@/lib/writings";

export default async function WritingsPage() {
  const ordered = await withReadingTimes(writings.toReversed());
  const total = ordered.length;

  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="space-y-3 border-b border-border/80 pb-6 sm:pb-8 animate-fade-in-up">
        <p className="font-mono text-xs uppercase tracking-widest text-portfolio-accent">
          Writings
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Notes, guides &amp; engineering.
        </h1>
        <p className="text-sm sm:text-base text-foreground-2 max-w-[60ch]">
          Practical write-ups on security, developer tooling, JavaScript
          patterns, and things learned while shipping.
        </p>
      </header>

      <div className="rounded-xl border border-border/80 bg-card/60 divide-y divide-border/70 overflow-hidden">
        {ordered.map((writing, index) => (
          <Link
            key={writing.id}
            href={`/writings/${writing.id}`}
            className="flex items-center justify-between gap-4 px-4 sm:px-5 py-4 hover:bg-accent/60 transition-colors group animate-fade-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-baseline gap-3.5 min-w-0">
              <span className="font-mono text-xs text-muted-foreground/70 shrink-0 tabular-nums">
                {String(total - index).padStart(2, "0")}
              </span>
              <span className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                {writing.title}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {writing.readingTime && (
                <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
                  {writing.readingTime}
                </span>
              )}
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
