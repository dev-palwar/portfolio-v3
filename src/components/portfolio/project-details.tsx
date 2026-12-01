import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { RenderIcon, getTechLabel } from "@/components/reusables/RenderIcon";
import { ProjectMetadata } from "@/components/project-metadata";
import { ProjectDetails, type Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectDetailsProps {
  project: Project;
  prevProject?: Pick<Project, "id" | "title"> | null;
  nextProject?: Pick<Project, "id" | "title"> | null;
}

function isDetailedProject(
  details: ProjectDetails | { features: string[] }[] | undefined
): details is ProjectDetails {
  return details !== undefined && !Array.isArray(details);
}

const linkCss =
  "[&_a]:text-foreground [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-2 hover:[&_a]:decoration-primary";

export function ProjectDetailsComponent({
  project,
  prevProject,
  nextProject,
}: ProjectDetailsProps) {
  const detailedDetails = isDetailedProject(project.details)
    ? project.details
    : null;

  const isBuilding = project.metadata?.status === "Building";

  const stackGroups = detailedDetails?.techStack
    ? ([
        ["Frontend", detailedDetails.techStack.frontend],
        ["Backend", detailedDetails.techStack.backend],
        ["Database", detailedDetails.techStack.database],
        ["Tools & Services", detailedDetails.techStack.tools],
        ["Other", detailedDetails.techStack.other],
      ] as const).filter(([, list]) => list && list.length > 0)
    : [];

  return (
    <article className="space-y-10 sm:space-y-12 animate-fade-in-up">
      {/* Header */}
      <header className="space-y-6">
        <div className="space-y-4">
          {project.metadata?.status && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono border",
                isBuilding
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  isBuilding
                    ? "bg-amber-500 animate-[softPulse_1.6s_ease-in-out_infinite]"
                    : "bg-emerald-500"
                )}
              />
              {project.metadata.status}
            </span>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl tracking-tight text-foreground leading-[1.08]">
            {project.title}
          </h1>

          <p
            className={cn(
              "text-base sm:text-lg leading-relaxed text-foreground-2 max-w-[65ch]",
              linkCss
            )}
            dangerouslySetInnerHTML={{ __html: project.description }}
          />
        </div>

        {/* Links + Stack */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 h-9 px-4 rounded-full text-xs sm:text-[13px] font-medium transition-all",
                    idx === 0
                      ? "bg-foreground text-background hover:opacity-90"
                      : "border border-border bg-card text-foreground hover:bg-accent"
                  )}
                >
                  <RenderIcon
                    name={link.label}
                    showTooltip={false}
                    className={cn(
                      "text-sm",
                      idx === 0 ? "text-background" : "text-muted-foreground"
                    )}
                  />
                  <span>
                    {link.label === "Live" ? "Visit Live Site" : link.label}
                  </span>
                  <ArrowUpRight className="size-3.5 opacity-70" />
                </a>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border/80 bg-card/70 text-[11px] font-mono text-foreground-2"
              >
                <RenderIcon
                  name={tech}
                  withColor
                  showTooltip={false}
                  className="text-xs"
                />
                <span>{getTechLabel(tech)}</span>
              </span>
            ))}
          </div>
        </div>

        {project.metadata && <ProjectMetadata metadata={project.metadata} />}
      </header>

      {/* Hero Visual */}
      {project.imageUrl && (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-border bg-card card-shadow">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className={cn(
              "object-cover",
              project.lightImageUrl && "hidden dark:block"
            )}
            priority
            sizes="(max-width: 640px) 100vw, 820px"
          />
          {project.lightImageUrl && (
            <Image
              src={project.lightImageUrl}
              alt={project.title}
              fill
              className="object-cover block dark:hidden"
              priority
              sizes="(max-width: 640px) 100vw, 820px"
            />
          )}
        </div>
      )}

      {/* Detailed Sections */}
      {detailedDetails && (
        <div className="space-y-10 sm:space-y-12">
          {detailedDetails.overview && (
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Overview
              </h2>
              <p
                className={cn(
                  "text-[15px] sm:text-base leading-[1.8] text-foreground-2 max-w-[68ch]",
                  linkCss
                )}
                dangerouslySetInnerHTML={{ __html: detailedDetails.overview }}
              />
            </section>
          )}

          {detailedDetails.whyBuilt && detailedDetails.whyBuilt.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Why I Built This
              </h2>
              <ul className="space-y-2.5">
                {detailedDetails.whyBuilt.map((reason, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground-2"
                  >
                    <span className="mt-2.5 size-1.5 rounded-full bg-portfolio-accent shrink-0" />
                    <span
                      className={linkCss}
                      dangerouslySetInnerHTML={{ __html: reason }}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detailedDetails.features && detailedDetails.features.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detailedDetails.features.map((feature, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-border/80 bg-card/60 p-4 text-sm leading-relaxed text-foreground-2 flex items-start gap-2.5"
                  >
                    <span className="font-mono text-[11px] text-portfolio-accent pt-0.5 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={linkCss}
                      dangerouslySetInnerHTML={{ __html: feature }}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {stackGroups.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Tech Stack
              </h2>
              <div className="rounded-xl border border-border/80 bg-card/60 divide-y divide-border/70">
                {stackGroups.map(([label, items]) => (
                  <div
                    key={label}
                    className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
                  >
                    <span className="w-36 shrink-0 font-mono text-xs text-muted-foreground">
                      {label}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {items?.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-secondary text-xs font-mono text-foreground-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {detailedDetails.challenges &&
            detailedDetails.challenges.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                  Challenges &amp; Solutions
                </h2>
                <div className="space-y-4">
                  {detailedDetails.challenges.map((challenge, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-border/80 bg-card/70 p-5 space-y-2.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 shrink-0 rounded-md bg-portfolio-accent-muted px-2 py-0.5 font-mono text-[11px] text-portfolio-accent">
                          Challenge
                        </span>
                        <h3 className="text-sm sm:text-base font-medium text-foreground">
                          {challenge}
                        </h3>
                      </div>
                      {detailedDetails.solutions?.[index] && (
                        <p
                          className={cn(
                            "text-sm leading-relaxed text-foreground-2 pl-0 sm:pl-[76px]",
                            linkCss
                          )}
                          dangerouslySetInnerHTML={{
                            __html: detailedDetails.solutions[index],
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

          {detailedDetails.impact && (
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Impact &amp; Achievements
              </h2>
              {detailedDetails.impact.achievements &&
                detailedDetails.impact.achievements.length > 0 && (
                  <ul className="space-y-2.5">
                    {detailedDetails.impact.achievements.map(
                      (achievement, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground-2"
                        >
                          <span className="mt-2.5 size-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span
                            dangerouslySetInnerHTML={{ __html: achievement }}
                          />
                        </li>
                      )
                    )}
                  </ul>
                )}
            </section>
          )}

          {detailedDetails.futurePlans &&
            detailedDetails.futurePlans.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                  Future Plans
                </h2>
                <ul className="space-y-2">
                  {detailedDetails.futurePlans.map((plan, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 size-1 rounded-full bg-muted-foreground/60 shrink-0" />
                      <span dangerouslySetInnerHTML={{ __html: plan }} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
        </div>
      )}

      {/* Legacy fallback */}
      {!detailedDetails &&
        Array.isArray(project.details) &&
        project.details.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              Features
            </h2>
            <ul className="space-y-2.5">
              {project.details.map((detail, detailIndex) =>
                detail.features.map((feature, featureIndex) => (
                  <li
                    key={`${detailIndex}-${featureIndex}`}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground-2"
                  >
                    <span className="mt-2 size-1.5 rounded-full bg-portfolio-accent shrink-0" />
                    <span dangerouslySetInnerHTML={{ __html: feature }} />
                  </li>
                ))
              )}
            </ul>
          </section>
        )}

      {/* Prev / Next Navigation */}
      {(prevProject || nextProject) && (
        <nav
          aria-label="More projects"
          className="pt-8 border-t border-border/80 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="rounded-xl border border-border/80 bg-card/60 hover:bg-card p-4 transition-colors group"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <ArrowLeft className="size-3 group-hover:-translate-x-0.5 transition-transform" />
                Previous
              </span>
              <p className="mt-1 font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.id}`}
              className="rounded-xl border border-border/80 bg-card/60 hover:bg-card p-4 transition-colors text-right group"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Next
                <ArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <p className="mt-1 font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
                {nextProject.title}
              </p>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
