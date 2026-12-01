"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { getTechLabel } from "../reusables/RenderIcon";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const {
    id,
    title,
    description,
    imageUrl,
    lightImageUrl,
    techStack,
    links,
    metadata,
  } = project;

  const isBuilding = metadata?.status === "Building";
  const visibleStack = techStack.slice(0, 4).map(getTechLabel);
  const extraCount = techStack.length - visibleStack.length;

  return (
    <article className="group flex flex-col">
      {/* Borderless rounded preview */}
      <Link
        href={`/projects/${id}`}
        aria-label={`View ${title} details`}
        className="relative aspect-[16/10] rounded-xl overflow-hidden bg-muted/70 block"
      >
        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt={title}
              fill
              loading="eager"
              className={cn(
                "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]",
                lightImageUrl && "hidden dark:block"
              )}
              sizes="(max-width: 640px) 100vw, 400px"
            />
            {lightImageUrl && (
              <Image
                src={lightImageUrl}
                alt={title}
                fill
                loading="eager"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] block dark:hidden"
                sizes="(max-width: 640px) 100vw, 400px"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-muted-foreground/50 text-xs font-mono">
              No preview
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/6 dark:ring-white/10"
        />

        {isBuilding && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-background/85 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-mono text-amber-600 dark:text-amber-400">
            <span className="size-1.5 rounded-full bg-amber-500 animate-[softPulse_1.6s_ease-in-out_infinite]" />
            Building
          </span>
        )}
      </Link>

      {/* Open, unboxed typography below */}
      <div className="pt-3.5 space-y-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <Link href={`/projects/${id}`} className="min-w-0">
            <h3 className="text-[16px] sm:text-[17px] font-medium tracking-tight text-foreground group-hover:text-primary transition-colors truncate">
              {title}
            </h3>
          </Link>

          {links && links.length > 0 && (
            <div className="flex items-center gap-2.5 shrink-0">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="size-3 opacity-70" />
                </a>
              ))}
            </div>
          )}
        </div>

        <p
          className="text-[13.5px] text-muted-foreground leading-relaxed line-clamp-2 [&_a]:text-foreground-2 [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-2"
          dangerouslySetInnerHTML={{
            __html: description.replace(/\n/g, " "),
          }}
        />

        <p className="pt-0.5 text-[11px] font-mono text-muted-foreground/75 truncate">
          {visibleStack.join(" · ")}
          {extraCount > 0 ? ` · +${extraCount}` : ""}
        </p>
      </div>
    </article>
  );
}
