"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const sections = [
  {
    title: "Overview",
    body: [
      "Standard Agents helps you research, simulate, and trade futures with AI agents.",
      "Agents are modular: connect data, define signals, layer risk, and execute.",
    ],
  },
  {
    title: "Key concepts",
    body: [
      "Agent: a program that observes markets and takes actions under constraints.",
      "Strategy: a composition of signal blocks, risk limits, and execution.",
      "Modes: paper, live, and backtest for safe iteration and deployment.",
    ],
  },
  {
    title: "Next steps",
    body: [
      "Join the waitlist on the landing page.",
      "Tell us your broker and markets; we’ll guide setup.",
    ],
  },
];

export default function DocsPage() {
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
              <h1 className="font-mono text-base sm:text-lg text-neutral-800 dark:text-neutral-100 mb-6">Docs</h1>
              <div className="space-y-6">
                {sections.map((s) => (
                  <section key={s.title}>
                    <h2 className="font-mono text-sm sm:text-base text-neutral-700 dark:text-neutral-300 mb-2">{s.title}</h2>
                    {s.body.map((line) => (
                      <p key={line} className="font-mono text-sm sm:text-[0.95rem] text-neutral-800 dark:text-neutral-100">
                        {line}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


