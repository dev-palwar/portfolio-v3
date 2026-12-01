import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { RenderIcon } from "@/components/reusables/RenderIcon";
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
        <div className="space-y-3.5">
          {project.metadata?.status && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-[11px] font-mono",
                isBuilding
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-emerald-600 dark:text-emerald-400"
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
        <div className="flex flex-col gap-[1.8rem]">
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
                      : "bg-secondary/80 text-foreground hover:bg-secondary"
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

          <div className="flex flex-wrap items-center gap-3">
            {project.techStack.map((tech) => (
              <RenderIcon
                key={tech}
                name={tech}
                withColor
                className="text-lg"
              />
            ))}
          </div>
        </div>
      </header>

      {/* Hero Visual */}
      {project.imageUrl && (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-muted/70 ring-1 ring-inset ring-black/5 dark:ring-white/10">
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
                    <span className="mt-2.5 size-1 rounded-full bg-portfolio-accent shrink-0" />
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
              <ul className="divide-y divide-border/50">
                {detailedDetails.features.map((feature, index) => (
                  <li
                    key={index}
                    className="py-3 first:pt-0 last:pb-0 text-sm sm:text-[15px] leading-relaxed text-foreground-2 flex items-start gap-3.5"
                  >
                    <span className="font-mono text-[11px] text-portfolio-accent pt-1 shrink-0 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={linkCss}
                      dangerouslySetInnerHTML={{ __html: feature }}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {stackGroups.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                Tech Stack
              </h2>
              <div className="divide-y divide-border/50 border-y border-border/50">
                {stackGroups.map(([label, items]) => (
                  <div
                    key={label}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6"
                  >
                    <span className="w-36 shrink-0 font-mono text-xs text-muted-foreground">
                      {label}
                    </span>
                    <p className="text-sm text-foreground-2">
                      {items?.join(" · ")}
                    </p>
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
                <div className="divide-y divide-border/50">
                  {detailedDetails.challenges.map((challenge, index) => (
                    <div
                      key={index}
                      className="py-4 first:pt-0 last:pb-0 space-y-2"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-portfolio-accent shrink-0">
                          Challenge
                        </span>
                        <h3 className="text-sm sm:text-base font-medium text-foreground">
                          {challenge}
                        </h3>
                      </div>
                      {detailedDetails.solutions?.[index] && (
                        <p
                          className={cn(
                            "text-sm leading-relaxed text-foreground-2 pl-0 sm:pl-[74px]",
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
                          <span className="mt-2.5 size-1 rounded-full bg-emerald-500 shrink-0" />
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
                    <span className="mt-2 size-1 rounded-full bg-portfolio-accent shrink-0" />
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
          className="pt-8 border-t border-border/60 flex items-center justify-between gap-4"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group min-w-0 py-1"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <ArrowLeft className="size-3 group-hover:-translate-x-0.5 transition-transform" />
                Previous
              </span>
              <p className="mt-0.5 font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group min-w-0 py-1 text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Next
                <ArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <p className="mt-0.5 font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
                {nextProject.title}
              </p>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
