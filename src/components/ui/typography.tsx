import React from "react";
import { cn } from "@/lib/utils";

type TypographyVariant =
  | "heading1"
  | "heading2"
  | "heading3"
  | "body"
  | "bodySm"
  | "listItem"
  | "helpText";

type TypographyProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  variant?: TypographyVariant;
};

const VARIANT_CLASSES: Record<TypographyVariant, string> = {
  heading1: "text-xl sm:text-2xl font-semibold tracking-tight text-foreground",
  heading2: "text-base sm:text-lg font-medium tracking-tight text-foreground",
  heading3: "text-sm font-medium tracking-tight text-foreground",
  body: "text-[15px] sm:text-base leading-relaxed text-foreground-2",
  bodySm: "text-sm leading-relaxed text-muted-foreground",
  listItem: "text-sm sm:text-[15px] leading-relaxed text-foreground-2",
  helpText: "text-xs font-mono text-muted-foreground",
};

export function Typography({
  className,
  as: Tag = "p",
  variant = "body",
  ...props
}: TypographyProps) {
  const classes = VARIANT_CLASSES[variant] || VARIANT_CLASSES.body;
  return <Tag className={cn(classes, className)} {...props} />;
}
