"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";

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
    <div className="min-h-dvh bg-white dark:bg-neutral-900 text-foreground px-4 sm:px-6 md:px-10 pt-2 pb-4 sm:pb-6 md:pb-10">
      <div className="mx-auto w-full max-w-4xl">
        <Card className="border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 overflow-hidden">
          <CardContent className="p-0">
            <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
              <div className="flex gap-2">
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
              </div>
            </div>

            <div className="p-4 sm:p-6 md:p-8">
              <h1 className="font-mono text-base sm:text-lg text-neutral-800 dark:text-neutral-100 mb-2">Docs</h1>
              <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mb-6">
                Overview of key concepts and next steps
              </p>
              <div className="space-y-6">
                {sections.map((s) => (
                  <section key={s.title}>
                    <h2 className="font-mono text-sm text-neutral-800 dark:text-neutral-100 mb-2">{s.title}</h2>
                    {s.body.map((line) => (
                      <p key={line} className="font-mono text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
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


