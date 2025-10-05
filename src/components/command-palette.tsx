"use client";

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
    id: "agent",
    title: "Agent Management",
    shortcut: "⌘ + A",
    description: "Create, configure, and manage trading agents",
    action: () => console.log("Navigate to agent management"),
  },
  {
    id: "profit",
    title: "Profit & Loss",
    shortcut: "⌘ + P",
    description: "View detailed P&L reports and analytics",
    action: () => console.log("Navigate to P&L"),
  },
  {
    id: "markets",
    title: "Markets Overview",
    shortcut: "⌘ + M",
    description: "View all available markets and instruments",
    action: () => console.log("Navigate to markets"),
  },
  {
    id: "config",
    title: "Edit Configuration",
    shortcut: "⌘ + E",
    description: "Edit risk policies and strategy parameters",
    action: () => console.log("Open configuration editor"),
  },
  {
    id: "start-stop",
    title: "Start/Stop Trading",
    shortcut: "⌘ + S",
    description: "Start or stop all trading agents",
    action: () => console.log("Toggle trading"),
  },
  {
    id: "reset",
    title: "Reset Session",
    shortcut: "⌘ + R",
    description: "Reset current trading session and metrics",
    action: () => console.log("Reset session"),
  },
  {
    id: "help",
    title: "Help",
    shortcut: "⌘ + H",
    description: "Open this command palette",
    action: () => {},
  },
  {
    id: "positions",
    title: "View Positions",
    shortcut: "⌘ + Shift + P",
    description: "Focus on active positions panel",
    action: () => console.log("Focus positions"),
  },
  {
    id: "zones",
    title: "View Zones",
    shortcut: "⌘ + Z",
    description: "View all active order blocks and zones",
    action: () => console.log("Focus zones"),
  },
  {
    id: "logs",
    title: "Trade Logs",
    shortcut: "⌘ + L",
    description: "View detailed trade execution logs",
    action: () => console.log("Focus logs"),
  },
  {
    id: "backtest",
    title: "Run Backtest",
    shortcut: "⌘ + B",
    description: "Run strategy backtests on historical data",
    action: () => console.log("Open backtest"),
  },
  {
    id: "docs",
    title: "Documentation",
    shortcut: "⌘ + D",
    description: "Open product documentation",
    action: () => console.log("Navigate to docs"),
  },
];

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "h" && (e.metaKey || e.ctrlKey)) {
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
          <CommandGroup heading="Navigation" className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 px-2 py-2">
            {commands.slice(0, 3).map((cmd) => (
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
          <CommandGroup heading="Actions" className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 px-2 py-2">
            {commands.slice(3, 7).map((cmd) => (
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
          <CommandGroup heading="Views" className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 px-2 py-2">
            {commands.slice(7).map((cmd) => (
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

