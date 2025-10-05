"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CORRECT_PASSWORD = "passywassy";
const SESSION_KEY = "app_authenticated";

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [isChecking, setIsChecking] = React.useState(true);

  // Check session storage on mount
  React.useEffect(() => {
    const authenticated = sessionStorage.getItem(SESSION_KEY);
    if (authenticated === "true") {
      setIsAuthenticated(true);
    }
    setIsChecking(false);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password === CORRECT_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setIsAuthenticated(true);
    } else {
      setError("Incorrect password");
      setPassword("");
    }
  };

  // Show nothing while checking session
  if (isChecking) {
    return null;
  }

  // Show password gate if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <div className="absolute inset-0 backdrop-blur-sm bg-neutral-50/80 dark:bg-neutral-900/80" />
        <Card className="relative z-10 w-full max-w-md mx-4 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
          <CardContent className="p-0">
            <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
              <div className="flex gap-2">
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="size-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
              </div>
            </div>

            <div className="p-6">
              <h1 className="font-mono text-base text-neutral-800 dark:text-neutral-100 mb-2">
                Password Required
              </h1>
              <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mb-6">
                Enter password to access Standard Agents
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="font-mono"
                  autoFocus
                />
                {error && (
                  <p className="font-mono text-xs text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}
                <Button type="submit" className="w-full">
                  Unlock
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show app if authenticated
  return <>{children}</>;
}

