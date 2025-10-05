"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";

type GlossaryTerm = {
  term: string;
  definition: string;
};

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "AI Copilot",
    definition: "LLM-powered interface layer that explains strategy decisions, accepts natural language commands, and provides analysis. Does NOT make trading decisions."
  },
  {
    term: "Algorithmic Trading",
    definition: "Using step-by-step computational procedures to make trading decisions automatically, as opposed to manual discretionary trading."
  },
  {
    term: "Alpha",
    definition: "Liquidity Provision strategy that captures spreads and provides market-making functionality."
  },
  {
    term: "ATR",
    definition: "Average True Range - measure of market volatility over a period, used for stop placement."
  },
  {
    term: "Backtest",
    definition: "Running a strategy against historical market data to evaluate its performance before live trading."
  },
  {
    term: "Beta",
    definition: "Order Flow Momentum strategy that trades VWAP/POV deviations and volume imbalances."
  },
  {
    term: "Break of Structure (BoS)",
    definition: "When price breaks through a significant high or low, indicating continuation of the current trend."
  },
  {
    term: "Change of Character (CHoCH)",
    definition: "When price breaks counter-trend structure, signaling a potential trend reversal."
  },
  {
    term: "Command Palette",
    definition: "Unified keyboard-driven interface (⌘+K) that handles both quick actions and natural language queries."
  },
  {
    term: "Context",
    definition: "Information passed to the AI with each query (current strategies, recent trades, market conditions) to provide relevant answers."
  },
  {
    term: "Daily Risk Budget",
    definition: "Maximum total risk allowed across all trades in a single day (e.g., 2.0%)."
  },
  {
    term: "Delta",
    definition: "Breakout strategy that trades volatility regime changes and range expansions."
  },
  {
    term: "Deterministic Logic",
    definition: "Code that produces the same output for the same input every time, ensuring backtestability and predictable behavior."
  },
  {
    term: "Drawdown",
    definition: "Peak-to-trough decline in account equity, measuring the largest loss from a high point."
  },
  {
    term: "Epsilon",
    definition: "News Fade strategy that counter-trades initial reactions to economic releases."
  },
  {
    term: "Eta",
    definition: "Imbalance Fill (FVG) strategy that targets gaps and fair value inefficiencies."
  },
  {
    term: "Fair Value Gap (FVG)",
    definition: "An imbalance in the market (gap between candle bodies) that price tends to fill later."
  },
  {
    term: "Gamma",
    definition: "Mean Reversion strategy that fades extremes and trades back to equilibrium levels."
  },
  {
    term: "HTF Bias",
    definition: "Higher Timeframe Bias - the overall directional trend identified on larger timeframes (4H, Daily)."
  },
  {
    term: "Liquidity Pool",
    definition: "Areas where stop losses cluster (e.g., above swing highs or below swing lows), targeted by institutional traders."
  },
  {
    term: "LTF Trigger",
    definition: "Lower Timeframe Trigger - precise entry confirmation on smaller timeframes (5m, 15m) aligned with HTF bias."
  },
  {
    term: "Market Structure",
    definition: "The pattern of swing highs and lows that determines trend direction and key price levels."
  },
  {
    term: "Order Block (OB)",
    definition: "A supply or demand zone where institutional orders are concentrated, often serving as support or resistance."
  },
  {
    term: "P&L",
    definition: "Profit and Loss - total gains or losses from trading activity."
  },
  {
    term: "Paper Trading",
    definition: "Simulated trading with fake money to test strategies without financial risk."
  },
  {
    term: "Per-Trade Risk",
    definition: "Maximum percentage of capital risked on a single trade (e.g., 0.5%)."
  },
  {
    term: "Position Size",
    definition: "Number of contracts traded, calculated based on risk percentage and stop distance."
  },
  {
    term: "POV",
    definition: "Percentage of Volume - trading a percentage of market volume to minimize impact."
  },
  {
    term: "R Multiple",
    definition: "Risk-to-reward ratio. 1R = initial risk, 2R = twice the risk as profit."
  },
  {
    term: "Session",
    definition: "Trading period with defined start/end times (e.g., 9:30-16:00 EST for equity futures)."
  },
  {
    term: "Slippage",
    definition: "Difference between expected trade price and actual execution price due to market movement."
  },
  {
    term: "Stateless Interaction",
    definition: "Each AI query is independent with no conversation history, more like a command line than a chatbot."
  },
  {
    term: "Stop Loss",
    definition: "Price level where a losing trade is automatically closed to limit losses."
  },
  {
    term: "Strategy",
    definition: "A named trading system (Alpha, Beta, Gamma, etc.) that implements specific rules for entry, exit, and risk management."
  },
  {
    term: "Theta",
    definition: "Liquidity Sweep strategy that trades stop hunts and false breakouts."
  },
  {
    term: "Timeframe Confluence",
    definition: "When multiple timeframes (e.g., 4H bias + 5m trigger) align to confirm a trading setup."
  },
  {
    term: "Tool Use",
    definition: "AI capability to call external functions (query database, fetch configs, calculate metrics) to answer user questions."
  },
  {
    term: "VWAP",
    definition: "Volume-Weighted Average Price - average price weighted by volume, used as a benchmark."
  },
  {
    term: "Win Rate",
    definition: "Percentage of trades that are profitable (e.g., 67% = 8 wins out of 12 trades)."
  },
  {
    term: "Zeta",
    definition: "Session Open Range strategy that trades breakouts from initial session balance."
  },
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

            <ScrollArea className="h-[80vh]" viewportClassName="scrollbar-hide">
              <div className="p-4 sm:p-6 md:p-8">
                <h1 className="font-mono text-base sm:text-lg text-neutral-800 dark:text-neutral-100 mb-2">Glossary</h1>
                <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mb-6">
                  Key terms and concepts for algorithmic trading with AI copilot
                </p>
                
                <div className="space-y-4">
                  {glossaryTerms.map((item) => (
                    <div key={item.term}>
                      <dt className="font-mono text-sm font-medium text-neutral-800 dark:text-neutral-100">
                        {item.term}
                      </dt>
                      <dd className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


