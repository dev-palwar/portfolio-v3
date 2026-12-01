"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

interface ReadingProgressPillProps {
  title: string;
}

const RADIUS = 9;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ReadingProgressPill({ title }: ReadingProgressPillProps) {
  const [progress, setProgress] = useState(0);
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;

    const nodes = Array.from(article.querySelectorAll("h1, h2, h3"));
    const collected: HeadingItem[] = nodes.map((el, index) => {
      if (!el.id) {
        const slug = (el.textContent || "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        el.id = slug ? `${slug}-${index}` : `section-${index}`;
      }
      return {
        id: el.id,
        text: el.textContent?.trim() || "",
        level: Number(el.tagName[1]),
      };
    });
    let rafId = 0;

    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 1;
      setProgress(ratio);

      let current = collected[0]?.id ?? "";
      for (const item of collected) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(() => {
      setHeadings(collected);
      update();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [title]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const activeHeading =
    headings.find((h) => h.id === activeId)?.text || title;

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
      {/* Compact TOC Popover */}
      {open && headings.length > 0 && (
        <div
          role="dialog"
          aria-label="Article sections"
          className="mb-2.5 w-[min(90vw,340px)] max-h-64 overflow-y-auto rounded-2xl bg-[#111110]/95 dark:bg-[#1f1f1d]/95 text-[#f4f2ec] backdrop-blur-md border border-white/10 p-2 shadow-[0_16px_44px_rgba(0,0,0,0.28)]"
        >
          <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/45">
            Contents · {Math.round(progress * 100)}%
          </p>
          <ul className="space-y-0.5">
            {headings.map((h) => (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(h.id)}
                  className={cn(
                    "w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors truncate",
                    h.level === 3 && "pl-5",
                    h.id === activeId
                      ? "bg-white/12 text-white font-medium"
                      : "text-white/65 hover:text-white hover:bg-white/6"
                  )}
                >
                  {h.text}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Floating Progress Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Reading progress ${Math.round(progress * 100)}%: ${activeHeading}`}
        className="w-[270px] sm:w-[320px] h-10 px-4 rounded-full bg-[#111110]/95 dark:bg-[#1f1f1d]/95 text-[#f4f2ec] backdrop-blur-md border border-white/12 shadow-[0_12px_32px_rgba(0,0,0,0.24)] flex items-center gap-3 hover:scale-[1.02] active:scale-[0.99] transition-transform"
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full shrink-0 transition-colors",
            progress >= 0.98 ? "bg-emerald-400" : "bg-white"
          )}
        />

        <span className="flex-1 min-w-0 text-left truncate text-xs sm:text-[13px] font-medium tracking-tight text-white/95">
          {activeHeading}
        </span>

        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          className="shrink-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.4"
          />
          <circle
            cx="12"
            cy="12"
            r={RADIUS}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
        </svg>
      </button>
    </div>
  );
}
