"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/portfolio";
import { projects as projectsData } from "@/data/projects";
import { cn } from "@/lib/utils";

const STATUS_FILTERS = ["All", "Completed", "Building"] as const;
type StatusFilter = (typeof STATUS_FILTERS)[number];

export default function Projects() {
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("All");

  const counts = useMemo(() => {
    return {
      All: projectsData.length,
      Completed: projectsData.filter((p) => p.metadata?.status === "Completed")
        .length,
      Building: projectsData.filter((p) => p.metadata?.status === "Building")
        .length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedStatus === "All") return projectsData;
    return projectsData.filter(
      (project) => project.metadata?.status === selectedStatus
    );
  }, [selectedStatus]);

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <header className="space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-portfolio-accent">
          Projects · {projectsData.length}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] tracking-tight text-foreground">
          Selected work &amp; experiments.
        </h1>
        <p className="text-sm sm:text-base text-foreground-2 max-w-[58ch] pt-1">
          Full-stack SaaS platforms, browser extensions, developer tools, and UI
          explorations.
        </p>

        {/* Filter pills - borderless */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          {STATUS_FILTERS.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  "inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium transition-colors",
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                )}
              >
                <span>{status}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    active ? "text-background/70" : "text-muted-foreground/65"
                  )}
                >
                  {counts[status]}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
