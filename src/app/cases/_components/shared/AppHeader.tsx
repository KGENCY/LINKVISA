"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function getBackHref(pathname: string): string | null {
  if (pathname === "/cases") return "/";
  const segments = pathname.replace(/\/$/, "").split("/");
  if (segments.length > 2) {
    return segments.slice(0, -1).join("/");
  }
  return null;
}

export default function AppHeader() {
  const pathname = usePathname();
  const backHref = pathname ? getBackHref(pathname) : null;

  const navItems = [
    { href: "/cases", label: "케이스 목록" },
  ];

  return (
    <header className="border-b border-black/5 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          {backHref && (
            <Link
              href={backHref}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-black/40 hover:bg-black/5 hover:text-black/70"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          )}
          <Link href="/" className="text-xl font-bold text-primary">
            LinkVisa
          </Link>
        </div>
        <nav className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname?.startsWith(item.href)
                  ? "text-primary"
                  : "text-black/60 hover:text-black"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
