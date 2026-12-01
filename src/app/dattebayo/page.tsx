import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { Typography } from "@/components/ui/typography";
import americaDecisionImg from "@/assets/dattebayo/america-decision.png";
import goldenGatePromiseImg from "@/assets/dattebayo/golden-gate-promise.png";
import luffyImg from "@/assets/dattebayo/luffy.png";

export const metadata: Metadata = {
  title: "dattebayo.",
  description: "Personal dream log.",
  robots: {
    index: false,
    follow: false,
  },
};

type DreamEntry = {
  id: string;
  date: string;
  title: string;
  note: string;
  image: StaticImageData;
  alt: string;
};

const DREAMS: DreamEntry[] = [
  {
    id: "01",
    date: "Dec 01, 2026 · 1:11 PM",
    title: "The Decision",
    note: "Maine soch liya bhai, mai America hi jaunga. Merse na hoygi yeh sarkari ki taiyari.",
    image: americaDecisionImg,
    alt: "WhatsApp conversation deciding to pursue America instead of government exam prep",
  },
  {
    id: "02",
    date: "Dec 01, 2026 · 1:44 PM",
    title: "Golden Gate Promise",
    note: "Ess mjak ko ek din reality me bdlna hai. Beta tujhe ek din SF ke golden bridge se photo bhejunga.",
    image: goldenGatePromiseImg,
    alt: "WhatsApp conversation promising to send a photo from the Golden Gate Bridge in San Francisco",
  },
];

export default function DattebayoPage() {
  return (
    <main className="min-h-screen pt-6 sm:pt-10">
      <header className="border-b border-border flex items-end justify-between gap-4 animate-fade-in-up">
        <div className="pb-8 sm:pb-12 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Dream Log · Private
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary flex items-baseline gap-1.5">
            dattebayo
            <span className="inline-block rounded-full h-2 w-2 bg-portfolio-accent" />
          </h1>
          <Typography
            variant="body"
            className="text-foreground-2 italic max-w-xl"
            style={{ fontFamily: "var(--font-family-serif)" }}
          >
            Receipts for the future. Every laugh, every promise, every day one step closer.
          </Typography>
        </div>
        <Image
          src={luffyImg}
          alt="Monkey D. Luffy giving a thumbs up"
          priority
          className="w-28 sm:w-40 h-auto shrink-0 select-none drop-shadow-sm"
          sizes="(max-width: 640px) 112px, 160px"
        />
      </header>

      <section className="section-spacing relative">
        <div className="space-y-12 sm:space-y-16 border-l border-border pl-5 sm:pl-8 ml-1.5">
          {DREAMS.map((dream, index) => (
            <article
              key={dream.id}
              className="relative space-y-4 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-portfolio-accent ring-4 ring-background"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Typography variant="heading2" className="font-semibold">
                  <span className="text-muted-foreground font-mono text-xs mr-2">
                    #{dream.id}
                  </span>
                  {dream.title}
                </Typography>
                <time className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {dream.date}
                </time>
              </div>

              <blockquote
                className="text-foreground/90 text-sm sm:text-base leading-relaxed border-l-2 border-primary/50 pl-3.5 italic"
                style={{ fontFamily: "var(--font-family-serif)" }}
              >
                &ldquo;{dream.note}&rdquo;
              </blockquote>

              <div className="rounded-xl border border-border bg-card p-1.5 sm:p-2 card-shadow overflow-hidden">
                <Image
                  src={dream.image}
                  alt={dream.alt}
                  placeholder="blur"
                  className="w-full h-auto rounded-lg object-contain"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 840px"
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
