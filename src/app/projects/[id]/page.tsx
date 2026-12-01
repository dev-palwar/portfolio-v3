import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailsComponent } from "@/components/portfolio";
import { projects as projectsData } from "@/data/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Dev Palwar`,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = projectsData.findIndex((project) => project.id === id);

  if (index === -1) {
    notFound();
  }

  const project = projectsData[index];
  const prevProject = index > 0 ? projectsData[index - 1] : null;
  const nextProject =
    index < projectsData.length - 1 ? projectsData[index + 1] : null;

  return (
    <ProjectDetailsComponent
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
