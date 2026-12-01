import Image from "next/image";
import bannerImage from "@/assets/cover-image.jpeg";

interface HeroProps {
  bannerText?: string;
}

export function Hero({ bannerText }: HeroProps) {
  return (
    <section
      aria-label={bannerText ? `Intro banner: ${bannerText}` : "Intro banner"}
      className="w-full animate-fade-in"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card card-shadow">
        <Image
          src={bannerImage}
          alt="Atmospheric mountain forest with quote: You make your own luck if you stay at it long enough."
          priority
          className="object-cover object-center w-full h-auto block"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 820px"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 dark:ring-white/10"
        />
      </div>
    </section>
  );
}
