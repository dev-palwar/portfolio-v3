import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/components/markdown/markdown-components";
import { calculateReadingTime } from "@/lib/utils";
import { getWritingContent } from "@/lib/writings";
import { writings } from "@/data/writings";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const writing = writings.find((w) => w.id === id);
  if (!writing) return { title: "Writing not found" };
  return {
    title: `${writing.title} — Dev Palwar`,
  };
}

export default async function WritingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ordered = writings.toReversed();
  const index = ordered.findIndex((w) => w.id === id);

  if (index === -1) {
    notFound();
  }

  const writing = ordered[index];
  const prevWriting = index > 0 ? ordered[index - 1] : null;
  const nextWriting = index < ordered.length - 1 ? ordered[index + 1] : null;

  const markdown = await getWritingContent(writing.contentPath);
  const readingTime = calculateReadingTime(markdown);

  return (
    <article className="space-y-8 animate-fade-in-up">
      {/* Article meta strip */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-border/70 font-mono text-xs text-muted-foreground">
        <span>
          Article #{String(ordered.length - index).padStart(2, "0")}
        </span>
        <span>{readingTime}</span>
      </div>

      {/* Markdown body */}
      <div className="prose-container">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={markdownComponents}
        >
          {markdown}
        </ReactMarkdown>
      </div>

      {/* Prev / Next navigation */}
      {(prevWriting || nextWriting) && (
        <nav
          aria-label="More writings"
          className="pt-8 border-t border-border/80 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {prevWriting ? (
            <Link
              href={`/writings/${prevWriting.id}`}
              className="rounded-xl border border-border/80 bg-card/60 hover:bg-card p-4 transition-colors group"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <ArrowLeft className="size-3 group-hover:-translate-x-0.5 transition-transform" />
                Newer
              </span>
              <p className="mt-1 font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
                {prevWriting.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextWriting && (
            <Link
              href={`/writings/${nextWriting.id}`}
              className="rounded-xl border border-border/80 bg-card/60 hover:bg-card p-4 transition-colors text-right group"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Older
                <ArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <p className="mt-1 font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
                {nextWriting.title}
              </p>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
