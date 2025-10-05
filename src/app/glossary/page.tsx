"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const promptVariants = [
  "sa:live ~/markets ❯",
  "sa:dev ~/agents ❯",
  "sa:backtest ~/sim ❯",
];

export default function GlossaryPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground p-4 sm:p-6 md:p-10">
      <div className="mx-auto w-full max-w-4xl">
        <Card className="border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
          <CardContent className="p-0">
            <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
              </div>
              <ThemeToggle />
            </div>

            <div className="p-4 sm:p-6 md:p-8">
              <h1 className="font-mono text-base sm:text-lg text-neutral-800 dark:text-neutral-100 mb-4">Glossary</h1>
              <p className="font-mono text-sm sm:text-[0.95rem] text-neutral-800 dark:text-neutral-100 mb-4">
                Prompt variants used across the product to indicate context and mode:
              </p>
              <div className="space-y-3">
                {promptVariants.map((p) => (
                  <div key={p} className="font-mono text-sm sm:text-[0.95rem] text-left text-neutral-800 dark:text-neutral-100">
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


