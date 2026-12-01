import Link from "next/link";
import { portfolioData } from "@/data/portfolio-data";
import { RenderIcon } from "./RenderIcon";

export function Footer() {
  const { name, socials } = portfolioData;

  return (
    <footer className="border-t border-border/70">
      <div className="container-main py-8 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span>{name}</span>
            <span className="text-muted-foreground/50">·</span>
            <a
              href="mailto:devpalwar06@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors font-mono text-xs"
            >
              devpalwar06@gmail.com
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            Building products, clean interfaces, and reliable backends.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <RenderIcon
                key={social.platform}
                name={social.platform}
                url={social.url}
                className="text-base hover:text-foreground transition-colors"
              />
            ))}
          </div>
          <span className="h-3.5 w-px bg-border" aria-hidden="true" />
          <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
            <Link
              href="/projects"
              className="hover:text-foreground transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/writings"
              className="hover:text-foreground transition-colors"
            >
              Writings
            </Link>
            <a
              href="/devs-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              CV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
