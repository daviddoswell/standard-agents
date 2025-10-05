"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function SubscriptionPage() {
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
              <h1 className="font-mono text-base sm:text-lg text-neutral-800 dark:text-neutral-100 mb-2">Subscription</h1>
              <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mb-6">
                Coming soon. Subscription plans and pricing will be available here.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

