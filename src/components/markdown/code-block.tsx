"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CodeBlock({
  children,
  ...props
}: React.ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.innerText;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="relative group my-6">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy code snippet"
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-md border border-border bg-background/90 px-2 py-1 text-[11px] font-mono text-muted-foreground opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-foreground transition-all"
      >
        {copied ? (
          <>
            <Check className="size-3 text-emerald-500" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="size-3" />
            <span>Copy</span>
          </>
        )}
      </button>
      <pre
        ref={preRef}
        className="p-4 rounded-xl bg-card border border-border overflow-x-auto text-[0.875rem] leading-relaxed card-shadow [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:mx-0 [&_code]:rounded-none [&_code]:text-[0.875rem]"
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
