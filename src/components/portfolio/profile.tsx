import Image from "next/image";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import type { SocialLink } from "@/types/portfolio";
import { RenderIcon } from "../reusables/RenderIcon";
import { CopyEmailButton } from "./copy-email-button";

interface ProfileProps {
  name: string;
  tagline: string;
  bio: string;
  bannerText?: string;
  socials: SocialLink[];
}

export function Profile({
  name,
  tagline,
  bio,
  bannerText,
  socials,
}: ProfileProps) {
  return (
    <section className="space-y-6 animate-fade-in-up animate-stagger-1">
      {/* Identity + Socials Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative size-13 sm:size-14 rounded-2xl overflow-hidden border border-border bg-card shrink-0 card-shadow">
            <Image
              src="/me.jpg"
              alt={name}
              fill
              sizes="56px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-0.5">
            <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-foreground flex items-baseline gap-1.5 leading-none">
              {name}
              <span
                aria-hidden="true"
                className="inline-block size-2 rounded-full bg-portfolio-accent"
              />
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span>{tagline}</span>
              {bannerText && (
                <>
                  <span className="text-border" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-xs text-foreground-2">
                    {bannerText}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-1.5">
          {socials.map((social) => (
            <div
              key={social.platform}
              className="size-8 rounded-lg border border-border/80 bg-card/70 hover:bg-accent hover:border-foreground/20 flex items-center justify-center transition-colors"
            >
              <RenderIcon
                name={social.platform}
                url={social.url}
                className="text-base text-muted-foreground hover:text-foreground transition-colors"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bio */}
      <p className="max-w-[66ch] text-[15px] sm:text-base leading-[1.75] text-foreground-2">
        {bio}
      </p>

      {/* Primary Actions */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <a
          href="mailto:devpalwar06@gmail.com"
          className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-foreground text-background text-xs sm:text-[13px] font-medium hover:opacity-90 transition-opacity"
        >
          <Mail className="size-3.5" />
          <span>Get in touch</span>
        </a>

        <a
          href="/devs-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full border border-border bg-card text-foreground text-xs sm:text-[13px] font-medium hover:bg-accent hover:border-foreground/20 transition-colors"
        >
          <FileText className="size-3.5 text-muted-foreground" />
          <span>Resume / CV</span>
          <ArrowUpRight className="size-3.5 text-muted-foreground" />
        </a>

        <CopyEmailButton />
      </div>
    </section>
  );
}
