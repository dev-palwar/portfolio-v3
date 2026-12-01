"use client";

import { NavigationButton } from "@/components/ui/navigation-button";
import { usePathname } from "next/navigation";

export default function WritingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isIndex = pathname === "/writings";

  return (
    <main className="min-h-screen">
      <NavigationButton
        href={isIndex ? "/" : "/writings"}
        label={isIndex ? "Home" : "All writings"}
      />
      {children}
    </main>
  );
}
