"use client";

/**
 * Command Palette - AI Copilot Interface
 * 
 * Current: Simple command list (Phase 0 mockup)
 * Future (Phase 9): Hybrid interface (Raycast/Linear style)
 * 
 * Features to implement:
 * - Quick actions (no AI): "start Alpha" → direct execution
 * - Natural language (AI): "why is Beta taking so many trades?" → LLM query
 * - Context-aware: ⌘+A opens filtered to "strategies", ⌘+P to "performance"
 * - Inline results: Display tables, charts, formatted responses in palette
 * - Confirmations: Structured UI for write operations (not just execute)
 * - Intent detection: Frontend decides if query needs AI or can be handled directly
 * 
 * Strategy names: Alpha, Beta, Gamma, Delta, Epsilon, Zeta, Eta, Theta
 * 
 * NOT a chatbot: Stateless interactions, no conversation history
 * IS the copilot: All AI interactions happen through this interface
 */

import * as React from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

type CommandItem = {
  id: string;
  title: string;
  shortcut: string;
  description: string;
  action: () => void;
};

const commands: CommandItem[] = [
  {
    id: "backtest",
    title: "backtest",
    shortcut: "⌘ + B",
    description: "run strategy backtests on historical data",
    action: () => console.log("Open backtest"),
  },
  {
    id: "config",
    title: "configuration",
    shortcut: "⌘ + E",
    description: "edit risk policies and strategy parameters",
    action: () => console.log("Open configuration editor"),
  },
  {
    id: "docs",
    title: "documentation",
    shortcut: "⌘ + D",
    description: "open product documentation",
    action: () => console.log("Navigate to docs"),
  },
  {
    id: "glossary",
    title: "glossary",
    shortcut: "⌘ + G",
    description: "view trading terminology and definitions",
    action: () => window.location.href = "/glossary",
  },
    {
      id: "help",
      title: "help",
      shortcut: "⌘ + H",
      description: "contact developer for assistance",
    action: () => {},
  },
  {
    id: "logs",
    title: "logs",
    shortcut: "⌘ + L",
    description: "view detailed trade execution logs",
    action: () => console.log("Focus logs"),
  },
  {
    id: "markets",
    title: "markets",
    shortcut: "⌘ + M",
    description: "view all available markets and instruments",
    action: () => console.log("Navigate to markets"),
  },
  {
    id: "positions",
    title: "positions",
    shortcut: "⌘ + Shift + P",
    description: "focus on active positions panel",
    action: () => console.log("Focus positions"),
  },
  {
    id: "profit",
    title: "profit",
    shortcut: "⌘ + P",
    description: "view detailed P&L reports and analytics",
    action: () => console.log("Navigate to P&L"),
  },
  {
    id: "reset",
    title: "reset",
    shortcut: "⌘ + R",
    description: "reset current trading session and metrics",
    action: () => console.log("Reset session"),
  },
  {
    id: "strategies",
    title: "strategies",
    shortcut: "⌘ + S",
    description: "view and control strategy execution (Alpha, Beta, etc.)",
    action: () => console.log("Navigate to strategy management"),
  },
  {
    id: "start-stop",
    title: "trading",
    shortcut: "⌘ + T",
    description: "start or stop all trading strategies",
    action: () => console.log("Toggle trading"),
  },
  {
    id: "zones",
    title: "zones",
    shortcut: "⌘ + Z",
    description: "view all active order blocks and zones",
    action: () => console.log("Focus zones"),
  },
];

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      // ⌘+K (primary) or ⌘+H (help context)
      if ((e.key === "k" || e.key === "h") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <Command className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <CommandInput 
          placeholder="Search commands..." 
          className="font-mono text-sm"
        />
        <CommandList>
          <CommandEmpty className="py-6 text-center font-mono text-sm text-neutral-500 dark:text-neutral-400">
            No commands found.
          </CommandEmpty>
          <CommandGroup className="p-2">
            {commands.map((cmd) => (
              <CommandItem
                key={cmd.id}
                onSelect={() => {
                  cmd.action();
                  setOpen(false);
                }}
                className="font-mono text-sm cursor-pointer"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-800 dark:text-neutral-100">{cmd.title}</span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">{cmd.description}</span>
                  </div>
                  <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 px-1.5 font-mono text-[10px] font-medium text-neutral-700 dark:text-neutral-300 opacity-100">
                    {cmd.shortcut}
                  </kbd>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}

