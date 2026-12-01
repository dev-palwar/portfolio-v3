import type { ProjectMetadata as ProjectMetadataType } from "@/types/portfolio";

interface ProjectMetadataProps {
  metadata: ProjectMetadataType;
}

export function ProjectMetadata({ metadata }: ProjectMetadataProps) {
  const entries = [
    metadata.role && { label: "Role", value: metadata.role },
    metadata.team && { label: "Team", value: metadata.team },
    metadata.timeline && { label: "Timeline", value: metadata.timeline },
    metadata.status && { label: "Status", value: metadata.status },
  ].filter(Boolean) as { label: string; value: string }[];

  if (entries.length === 0) return null;

  return (
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-border/80">
      {entries.map((item) => (
        <div key={item.label} className="space-y-1">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {item.label}
          </dt>
          <dd className="text-sm font-medium text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
