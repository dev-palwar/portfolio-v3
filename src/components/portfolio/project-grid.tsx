import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectCard } from "@/components/reusables/project-card";
import { SectionHeader } from "@/components/portfolio/experience";

interface ProjectGridProps {
  projects: Project[];
  title?: string;
  limit?: number;
}

export function ProjectGrid({
  projects,
  title = "Featured Work",
  limit = 4,
}: ProjectGridProps) {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, limit);

  return (
    <section className="space-y-6">
      <SectionHeader
        index="02"
        title={title}
        right={
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span>All ({projects.length})</span>
            <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
