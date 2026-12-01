"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const EMAIL = "devpalwar06@gmail.com";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
      aria-label="Copy email address"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-foreground">Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          <span className="hidden sm:inline">{EMAIL}</span>
          <span className="sm:hidden">Copy email</span>
        </>
      )}
    </button>
  );
}
