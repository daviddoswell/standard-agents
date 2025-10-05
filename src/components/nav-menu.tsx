"use client";

import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function NavMenu() {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/terminal", label: "Terminal" },
    { href: "/docs", label: "Documentation" },
    { href: "/glossary", label: "Glossary" },
    { href: "/subscription", label: "Subscription" },
  ];

  return (
    <div className="py-4 relative bg-white dark:bg-neutral-900">
      <div className="absolute right-4 top-4 sm:right-6 lg:right-8">
        <ThemeToggle />
      </div>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 px-4 py-2 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

