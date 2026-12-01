"use client";

import { NavigationButton } from "@/components/ui/navigation-button";
import { usePathname } from "next/navigation";

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isIndex = pathname === "/projects";

  return (
    <main className="min-h-screen">
      <NavigationButton
        href={isIndex ? "/" : "/projects"}
        label={isIndex ? "Home" : "All projects"}
      />
      {children}
    </main>
  );
}
