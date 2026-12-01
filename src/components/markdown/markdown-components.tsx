import type { Components } from "react-markdown";
import { CodeBlock } from "./code-block";

function resolveImageSrc(src: string | undefined): string {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  if (src.startsWith("/")) return src;
  const filename = src.split("/").pop() || src;
  return `/assets/writings/${filename}`;
}

export const markdownComponents: Components = {
  h1({ children, ...props }) {
    return (
      <h1
        className="scroll-mt-20 text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mt-10 mb-5 first:mt-0 tracking-tight leading-tight"
        {...props}
      >
        {children}
      </h1>
    );
  },

  h2({ children, ...props }) {
    return (
      <h2
        className="scroll-mt-20 text-xl sm:text-2xl font-semibold text-foreground mt-10 mb-4 first:mt-0 tracking-tight pb-2.5 border-b border-border/50"
        {...props}
      >
        {children}
      </h2>
    );
  },

  h3({ children, ...props }) {
    return (
      <h3
        className="scroll-mt-20 text-lg sm:text-xl font-semibold text-foreground mt-8 mb-3 first:mt-0 tracking-tight"
        {...props}
      >
        {children}
      </h3>
    );
  },

  h4({ children, ...props }) {
    return (
      <h4
        className="text-base font-semibold text-foreground mt-6 mb-2 first:mt-0"
        {...props}
      >
        {children}
      </h4>
    );
  },

  p({ children, ...props }) {
    return (
      <p
        className="text-[15.5px] sm:text-[1.03125rem] leading-[1.8] text-foreground-2 mb-5 last:mb-0"
        {...props}
      >
        {children}
      </p>
    );
  },

  ul({ children, ...props }) {
    return (
      <ul className="my-5 ml-1 space-y-2 list-none" {...props}>
        {children}
      </ul>
    );
  },

  ol({ children, ...props }) {
    return (
      <ol className="my-5 ml-1 space-y-2 list-none counter-reset-list" {...props}>
        {children}
      </ol>
    );
  },

  li({ children, ...props }) {
    return (
      <li
        className="relative pl-5 text-[15.5px] sm:text-[1.03125rem] leading-[1.75] text-foreground-2 before:content-['•'] before:absolute before:left-0 before:text-portfolio-accent before:font-bold"
        {...props}
      >
        {children}
      </li>
    );
  },

  code({ className, children, ...props }) {
    const isInline = !className;

    if (isInline) {
      return (
        <code
          className="px-1.5 py-0.5 mx-0.5 rounded-md border border-border/60 bg-secondary text-foreground text-[0.875em] font-mono"
          {...props}
        >
          {children}
        </code>
      );
    }

    return (
      <code className="text-[0.875rem] font-mono text-foreground" {...props}>
        {children}
      </code>
    );
  },

  pre({ children, ...props }) {
    return <CodeBlock {...props}>{children}</CodeBlock>;
  },

  img({ src, alt }) {
    const resolvedSrc = resolveImageSrc(typeof src === "string" ? src : undefined);

    return (
      <span className="block my-8">
        <span className="block relative rounded-2xl overflow-hidden border border-border bg-card card-shadow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedSrc}
            alt={alt || ""}
            className="w-full h-auto object-cover"
          />
        </span>
        {alt && alt !== (typeof src === "string" ? src.split("/").pop() : "") && (
          <span className="block mt-2.5 text-center text-xs font-mono text-muted-foreground">
            {alt}
          </span>
        )}
      </span>
    );
  },

  a({ href, children, ...props }) {
    const isExternal = href?.startsWith("http");

    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-foreground font-medium underline decoration-portfolio-accent/50 underline-offset-2 hover:decoration-portfolio-accent hover:text-primary transition-colors"
        {...props}
      >
        {children}
      </a>
    );
  },

  strong({ children, ...props }) {
    return (
      <strong className="font-semibold text-foreground" {...props}>
        {children}
      </strong>
    );
  },

  em({ children, ...props }) {
    return (
      <em className="italic text-foreground/90" {...props}>
        {children}
      </em>
    );
  },

  blockquote({ children, ...props }) {
    return (
      <blockquote
        className="my-6 py-3 px-4 rounded-r-xl border-l-2 border-portfolio-accent bg-card/70 italic text-foreground-2"
        {...props}
      >
        {children}
      </blockquote>
    );
  },

  hr({ ...props }) {
    return (
      <hr
        className="my-10 border-none h-px bg-border/80"
        {...props}
      />
    );
  },

  table({ children, ...props }) {
    return (
      <div className="my-6 overflow-x-auto rounded-xl border border-border bg-card/50">
        <table className="w-full text-sm text-left" {...props}>
          {children}
        </table>
      </div>
    );
  },

  thead({ children, ...props }) {
    return (
      <thead
        className="bg-secondary/60 text-foreground border-b border-border"
        {...props}
      >
        {children}
      </thead>
    );
  },

  tbody({ children, ...props }) {
    return (
      <tbody className="divide-y divide-border/70" {...props}>
        {children}
      </tbody>
    );
  },

  tr({ children, ...props }) {
    return (
      <tr className="hover:bg-accent/40 transition-colors" {...props}>
        {children}
      </tr>
    );
  },

  th({ children, ...props }) {
    return (
      <th className="px-4 py-3 font-semibold text-foreground" {...props}>
        {children}
      </th>
    );
  },

  td({ children, ...props }) {
    return (
      <td className="px-4 py-3 text-foreground-2" {...props}>
        {children}
      </td>
    );
  },
};
