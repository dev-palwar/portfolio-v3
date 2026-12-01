"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeSwitcher from "./theme-switcher-button";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Writings", href: "/writings" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <div className="container-main h-14 flex items-center justify-between gap-4">
        {/* Brand mark — hidden on homepage */}
        {!isHome ? (
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="relative size-6 rounded-full overflow-hidden shrink-0">
              <Image
                src="/me.jpg"
                alt="Dev Palwar"
                fill
                sizes="24px"
                className="object-cover"
              />
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground flex items-baseline gap-0.5">
              dev
              <span className="inline-block size-1.5 rounded-full bg-portfolio-accent transition-transform duration-200 group-hover:scale-125" />
            </span>
          </Link>
        ) : (
          <div />
        )}

        {/* Desktop navigation + controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-1 mr-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[13px] font-medium transition-colors duration-200",
                    active
                      ? "text-foreground bg-secondary/80"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="/devs-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Resume
              <ArrowUpRight className="size-3 opacity-70" />
            </a>
          </nav>

          <ThemeSwitcher />

          {/* Mobile menu */}
          <div className="sm:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors"
                >
                  <Menu className="size-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44 p-1.5">
                {NAV_ITEMS.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "w-full text-sm",
                        isActive(item.href) && "font-medium text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <a
                    href="/devs-resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full text-sm"
                  >
                    <span>Resume / CV</span>
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href="mailto:devpalwar06@gmail.com"
                    className="flex items-center justify-between w-full text-sm"
                  >
                    <span>Get in touch</span>
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
