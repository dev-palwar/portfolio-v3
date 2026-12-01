"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { RenderIcon } from "../reusables/RenderIcon";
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
  const visibleStack = techStack.slice(0, 5);
  const extraCount = techStack.length - visibleStack.length;

  return (
    <article className="group h-full flex flex-col rounded-2xl border border-border/85 bg-card overflow-hidden card-shadow hover:card-shadow-hover hover:border-foreground/20 transition-all duration-300">
      {/* Thumbnail */}
      <Link
        href={`/projects/${id}`}
        aria-label={`View ${title} details`}
        className="relative aspect-[16/10] overflow-hidden bg-muted border-b border-border/70 block"
      >
        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt={title}
              fill
              loading="eager"
              className={cn(
                "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]",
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
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] block dark:hidden"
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

        {isBuilding && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-background/85 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-mono text-amber-600 dark:text-amber-400">
            <span className="size-1.5 rounded-full bg-amber-500 animate-[softPulse_1.6s_ease-in-out_infinite]" />
            Building
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/projects/${id}`} className="min-w-0">
            <h3 className="font-serif text-[1.6rem] leading-tight tracking-normal text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>

          {links && links.length > 0 && (
            <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
              {links.map((link) => (
                <div
                  key={link.label}
                  className="size-7 rounded-lg border border-border/80 bg-background/60 hover:bg-accent hover:border-foreground/20 flex items-center justify-center transition-colors"
                >
                  <RenderIcon
                    name={link.label}
                    url={link.url}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <p
          className="text-sm text-foreground-2 leading-relaxed line-clamp-3 [&_a]:text-foreground [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-2 hover:[&_a]:decoration-primary"
          dangerouslySetInnerHTML={{
            __html: description.replace(/\n/g, "<br />"),
          }}
        />

        {/* Footer */}
        <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {visibleStack.map((tag) => (
              <RenderIcon
                key={tag}
                name={tag}
                className="text-[15px]"
                withColor
              />
            ))}
            {extraCount > 0 && (
              <span className="text-[11px] font-mono text-muted-foreground">
                +{extraCount}
              </span>
            )}
          </div>

          <Link
            href={`/projects/${id}`}
            className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors shrink-0"
          >
            <span>Details</span>
            <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
