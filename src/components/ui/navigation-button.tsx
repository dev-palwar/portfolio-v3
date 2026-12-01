"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface NavigationButtonProps {
  href?: string;
  label?: string;
  className?: string;
  direction?: "left" | "right";
}

export function NavigationButton({
  href,
  label = "Back",
  className,
  direction = "left",
}: NavigationButtonProps) {
  const router = useRouter();

  const baseClass = cn(
    "mb-6 sm:mb-8 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors group",
    className
  );

  if (!href) {
    return (
      <button type="button" onClick={() => router.back()} className={baseClass}>
        <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform duration-200" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <Link href={href} className={baseClass}>
      {direction === "left" ? (
        <>
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>{label}</span>
        </>
      ) : (
        <>
          <span>{label}</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </>
      )}
    </Link>
  );
}
