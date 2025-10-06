"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const lines = [
  "Trade futures like a fund. Control it like ChatGPT.",
  "",
  "Institutional strategies run 24/7 on your account—scanning market structure, identifying high-probability setups, and executing automatically.",
  "",
  "No coding. No watching charts. No emotional override at 2am.",
  "",
  "Plain English commands:",
  "",
  '→ "Why did alpha-3 enter that position at 13:29?"',
  "",
  '→ "Tighten stops across strategies for 24 hours."',
  "",
  '→ "Which order blocks got tapped before filling?"',
  "",
  "The command palette is your AI control center. Natural language in, system commands out.",
  "",
  "All the power of algorithmic trading. None of the black box.",
  "",
  "We'll automate the discipline. You keep your edge.",
  "",
  "Join the waitlist"
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useTypewriter(fullText: string, speedMs = 18) {
  const [text, setText] = React.useState("");
  React.useEffect(() => {
    let isCancelled = false;
    let index = 0;
    function tick() {
      if (isCancelled) return;
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index += 1;
        window.requestAnimationFrame(() => setTimeout(tick, speedMs));
      }
    }
    tick();
    return () => {
      isCancelled = true;
    };
  }, [fullText, speedMs]);
  return text;
}

export default function Home() {
  const getStartedIndex = React.useMemo(
    () => lines.findIndex((l) => l.trim() === "Get started:"),
    []
  );
  const introLines = React.useMemo(
    () => (getStartedIndex >= 0 ? lines.slice(0, getStartedIndex) : lines),
    [getStartedIndex]
  );
  const afterLines = React.useMemo(
    () => (getStartedIndex >= 0 ? lines.slice(getStartedIndex) : []),
    [getStartedIndex]
  );

  const introCombined = React.useMemo(() => introLines.join("\n"), [introLines]);
  const afterCombined = React.useMemo(() => afterLines.join("\n"), [afterLines]);

  const typedIntro = useTypewriter(introCombined, 10);
  const [startAfter, setStartAfter] = React.useState(false);
  React.useEffect(() => {
    if (typedIntro.length === introCombined.length) {
      setStartAfter(true);
    }
  }, [typedIntro.length, introCombined.length]);
  const typedAfter = useTypewriter(startAfter ? afterCombined : "", 10);
  const [revealForm, setRevealForm] = React.useState(false);

  const cursorRef = React.useRef<HTMLSpanElement | null>(null);
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);
  const isValidEmail = React.useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);

  React.useEffect(() => {
    if (!cursorRef.current) return;
    cursorRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [typedIntro, typedAfter]);

  React.useEffect(() => {
    if (getStartedIndex >= 0) {
      if (afterCombined.length > 0 && typedAfter.length === afterCombined.length) {
        setRevealForm(true);
      }
    } else {
      if (typedIntro.length === introCombined.length) {
        setRevealForm(true);
      }
    }
  }, [typedIntro.length, typedAfter.length, introCombined.length, afterCombined.length, getStartedIndex]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setMessage("Please enter a valid email.");
      return;
    }
    try {
      setSubmitting(true);
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to join waitlist");
      }
      setMessage("You're on the waitlist — talk soon!");
      setEmail("");
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-dvh bg-white dark:bg-neutral-900 text-foreground px-4 sm:px-6 md:px-10 pt-2 pb-4 sm:pb-6 md:pb-10">
      <div className="mx-auto w-full max-w-4xl">
        <Card className="border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 overflow-hidden min-h-[70dvh]">
          <CardContent className="p-0">
            <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
              <div className="flex gap-2">
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
              </div>
            </div>

            <div className="p-4 sm:p-6 md:p-8">
              <h1 className="font-mono text-base sm:text-lg text-neutral-800 dark:text-neutral-100 mb-6">$ Standard Agents</h1>
              <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-left text-neutral-600 dark:text-neutral-400" role="region" aria-live="polite">
                {typedIntro}
                {getStartedIndex < 0 && (
                  <span ref={cursorRef} className="inline-block align-baseline translate-y-[0.15em] cursor-block" aria-hidden></span>
                )}
              </pre>
              {getStartedIndex >= 0 && (
                <pre className="mt-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-left text-neutral-600 dark:text-neutral-400" role="region" aria-live="polite">
                  {typedAfter}
                  <span ref={cursorRef} className="inline-block align-baseline translate-y-[0.15em] cursor-block" aria-hidden></span>
                </pre>
              )}
              {getStartedIndex >= 0 && (
                <Separator className="my-3" />
              )}
              {getStartedIndex >= 0 && (
                <div className="mt-2 flex gap-4">
                  <Link
                    href="/docs"
                    className="no-underline font-mono text-sm text-neutral-800 dark:text-neutral-100 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    docs
                  </Link>
                  <Link
                    href="/glossary"
                    className="no-underline font-mono text-sm text-neutral-800 dark:text-neutral-100 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    glossary
                  </Link>
                </div>
              )}
              {revealForm && (
                <form
                  onSubmit={onSubmit}
                  className="mt-6 flex flex-row flex-nowrap gap-3 items-center fade-in-left-slow"
                  aria-label="Join the waitlist"
                >
                  <label htmlFor="email" className="sr-only">Email address</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-1/4 h-12"
                    required
                    autoComplete="email"
                    inputMode="email"
                    pattern={EMAIL_REGEX.source}
                    aria-invalid={!isValidEmail && email.length > 0}
                  />
                  <Button type="submit" disabled={submitting || !isValidEmail} className="w-1/4 h-12">
                    {submitting ? "Submitting…" : "Submit"}
                  </Button>
                </form>
              )}
              {message && (
                <p className="mt-3 font-mono text-xs text-neutral-600 dark:text-neutral-400" role="status" aria-live="polite">
                  {message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
