"use client";

import { usePathname } from "next/navigation";
import { User } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/candidates/new": "Nieuwe kandidaat",
  "/settings": "Instellingen",
};

export function Header() {
  const pathname = usePathname();

  const getTitle = () => {
    if (pathname.startsWith("/candidates/") && pathname !== "/candidates/new") {
      return "Kandidaat Details";
    }
    return pageTitles[pathname] || "ProfileGen";
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white/80 backdrop-blur-sm px-6">
      <h1 className="text-lg font-semibold text-foreground">{getTitle()}</h1>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            Assessor
          </span>
        </div>
      </div>
    </header>
  );
}
