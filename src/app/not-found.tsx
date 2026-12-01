import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import errorImage from "@/assets/error.jpg";

export default function NotFound() {
  return (
    <main className="py-20 sm:py-28 flex flex-col items-center justify-center text-center gap-5 animate-fade-in-up">
      <div className="relative size-24 rounded-2xl overflow-hidden border border-border card-shadow">
        <Image src={errorImage} alt="Not found" fill className="object-cover" />
      </div>

      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-portfolio-accent">
          404
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-foreground">
          Page not found
        </h1>
        <p className="text-sm text-foreground-2 max-w-xs">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-border bg-card text-xs sm:text-sm font-medium text-foreground hover:bg-accent transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to home</span>
      </Link>
    </main>
  );
}
