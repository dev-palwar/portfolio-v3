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
    <div className="space-y-8 sm:space-y-10">
      {/* Page Header */}
      <header className="space-y-3 border-b border-border/80 pb-6 sm:pb-8 animate-fade-in-up">
        <p className="font-mono text-xs uppercase tracking-widest text-portfolio-accent">
          Projects
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Selected work &amp; experiments.
        </h1>
        <p className="text-sm sm:text-base text-foreground-2 max-w-[60ch]">
          Full-stack SaaS platforms, browser extensions, developer tools, and UI
          explorations.
        </p>

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3">
          {STATUS_FILTERS.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  "inline-flex items-center gap-2 h-8 px-3 rounded-full text-xs font-medium transition-colors border",
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card/70 text-muted-foreground border-border hover:text-foreground hover:bg-accent"
                )}
              >
                <span>{status}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    active ? "text-background/75" : "text-muted-foreground/75"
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="animate-fade-in-up h-full"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
