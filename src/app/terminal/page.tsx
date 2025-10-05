"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CommandPalette } from "@/components/command-palette";
import { Skeleton } from "@/components/ui/skeleton";

type Strategy = {
  id: string;
  name: string;
  type: string;
  pnl: number;
  status: "idle" | "scanning" | "trading";
};

type LogEntry = { ts: string; msg: string };

type Position = {
  symbol: string;
  side: "LONG" | "SHORT";
  qty: number;
  avgPrice: number;
  pnl: number;
};

const initialStrategies: Strategy[] = [
  { id: "alpha", name: "Alpha", type: "Liquidity Provision", pnl: 0, status: "idle" },
  { id: "beta", name: "Beta", type: "Order Flow Momentum (VWAP/POV)", pnl: 0, status: "idle" },
  { id: "gamma", name: "Gamma", type: "Mean Reversion", pnl: 0, status: "idle" },
  { id: "delta", name: "Delta", type: "Breakout (Volatility Regime)", pnl: 0, status: "idle" },
  { id: "epsilon", name: "Epsilon", type: "News Fade", pnl: 0, status: "idle" },
  { id: "zeta", name: "Zeta", type: "Session Open Range", pnl: 0, status: "idle" },
  { id: "eta", name: "Eta", type: "Imbalance Fill (FVG)", pnl: 0, status: "idle" },
  { id: "theta", name: "Theta", type: "Liquidity Sweep", pnl: 0, status: "idle" },
];

function formatDollars(value: number) {
  return `${value >= 0 ? "+" : "-"}$${Math.abs(value).toFixed(2)}`;
}

export default function TerminalPage() {
  const [strategies, setStrategies] = React.useState<Strategy[]>(initialStrategies);
  const [logs, setLogs] = React.useState<LogEntry[]>([]);
  const [positions, setPositions] = React.useState<Position[]>([]);
  const [session, setSession] = React.useState({
    startedAt: null as number | null,
    totalTrades: 0,
    realizedPnl: 0,
    unrealizedPnl: 0,
  });
  const [htf, setHtf] = React.useState({ 
    bias: "Bullish", 
    atr: 24, 
    nextBarEtaSec: 281,
    structure: "Bullish",
    lastBos: "4H CHoCH ↑ @ 5024.50"
  });
  const [risk] = React.useState({
    dailyBudget: 2.0,
    dailyUsed: 0.43,
    perTrade: 0.5,
    killSwitch: false
  });
  const [zones] = React.useState([
    { type: "Demand OB", price: 5012, touches: 1, fresh: true },
    { type: "Supply OB", price: 5048, touches: 2, fresh: false }
  ]);
  const [bookSummary, setBookSummary] = React.useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = React.useState(true);

  React.useEffect(() => {
    setSession((s) => ({ ...s, startedAt: Date.now() }));
    const interval = setInterval(() => {
      setStrategies((prev) =>
        prev.map((s) => {
          const delta = (Math.random() - 0.5) * 20;
          const statusPool: Strategy["status"][] = ["idle", "scanning", "trading"];
          return { ...s, pnl: s.pnl + delta, status: statusPool[Math.floor(Math.random() * statusPool.length)] };
        })
      );

      const symbols = ["ESZ4", "NQZ4", "CLF5", "GCZ4"];
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const side = Math.random() > 0.5 ? "BUY" : "SELL";
      const qty = [1, 2, 3, 5][Math.floor(Math.random() * 4)];
      const price = 5000 + Math.random() * 40 - 20;
      const strategy = strategies[Math.floor(Math.random() * strategies.length)].name;
      const ts = new Date().toLocaleTimeString();

      setLogs((prev) => [{ ts, msg: `${strategy} ${side} ${qty} ${symbol} @ ${price.toFixed(2)}` }, ...prev].slice(0, 60));
      setSession((s) => ({
        ...s,
        totalTrades: s.totalTrades + 1,
        realizedPnl: s.realizedPnl + (Math.random() - 0.5) * 25,
        unrealizedPnl: s.unrealizedPnl + (Math.random() - 0.5) * 10,
      }));

      setHtf((h) => ({ ...h, nextBarEtaSec: h.nextBarEtaSec > 0 ? h.nextBarEtaSec - 1 : 300 }));

      setPositions((prev) => {
        const existing = prev.find((p) => p.symbol === symbol);
        const sign = side === "BUY" ? 1 : -1;
        if (!existing) {
          return [{ symbol, side: (sign > 0 ? "LONG" : "SHORT") as "LONG" | "SHORT", qty, avgPrice: price, pnl: 0 }, ...prev].slice(0, 8);
        }
        const newQty = existing.qty + sign * qty;
        const newSide: "LONG" | "SHORT" = newQty === 0 ? existing.side : newQty > 0 ? "LONG" : "SHORT";
        const newAvg = (existing.avgPrice * Math.abs(existing.qty) + price * qty) / Math.max(1, Math.abs(newQty));
        const newPnl = (price - existing.avgPrice) * existing.qty;
        return [{ ...existing, qty: newQty, side: newSide, avgPrice: newAvg, pnl: newPnl }, ...prev.filter((p) => p.symbol !== symbol)].slice(0, 8);
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [strategies]);

  // Simulate fetching SITREP (will be replaced with actual LLM call)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setBookSummary(
        "Market conditions are favorable with bullish HTF bias confirmed.\n\nCurrently 4 active positions across ES, NQ, CL, and GC with mixed directional exposure.\n\nBeta strategy showing strong performance with 73% win rate today.\n\nRisk utilization at 22% of daily budget with adequate room for additional setups.\n\nNext key evaluation at top of hour for liquidity-provision opportunities."
      );
      setLoadingSummary(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CommandPalette />
      <div className="min-h-screen bg-white dark:bg-neutral-900 text-foreground px-4 sm:px-6 md:px-10 pt-2 pb-4 sm:pb-6 md:pb-10">
        <div className="mx-auto w-full max-w-[1100px]">
          <Card className="border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 overflow-hidden">
          <CardContent className="p-0 flex flex-col h-[85vh]">
            {/* Window chrome */}
            <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-2 flex-shrink-0">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
                <span className="w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700" aria-hidden />
              </div>
            </div>

            {/* Toolbar */}
            <div className="p-4 flex items-center justify-between flex-shrink-0">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-neutral-700 dark:text-neutral-300">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                $ Standard Agents
              </div>
              <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400" suppressHydrationWarning>
                @daviddoswell | {new Date().toDateString()} {new Date().toLocaleTimeString()}
              </div>
              <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <span>⌘ + K Command Palette</span>
              </div>
            </div>

            {/* Main scrollable area */}
            <div className="p-4 sm:p-6 flex-1 overflow-auto scrollbar-hide">
              <div className="flex flex-col gap-4">
                {/* Strategy strip */}
                <div className="overflow-x-auto scrollbar-hide">
                  <div className="flex gap-3">
                    {strategies.map((s) => (
                      <div key={s.id} className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3 flex-shrink-0 w-64">
                        <div className="flex items-center justify-between">
                          <div className="font-mono text-sm text-neutral-800 dark:text-neutral-100">{s.name}</div>
                          <span className={"w-2 h-2 rounded-full " + (s.status === "trading" ? "bg-green-500" : s.status === "scanning" ? "bg-yellow-500" : "bg-neutral-400")}></span>
                        </div>
                        <div className="font-mono text-xs text-neutral-600 dark:text-neutral-400 mt-1">{s.type}</div>
                        <div className="font-mono text-[11px] text-neutral-500 dark:text-neutral-500 mt-1">RR 1:2 • $50/tick</div>
                        <div className="font-mono text-xs mt-2 flex items-center gap-3">
                          <span className={s.pnl >= 0 ? "text-green-600" : "text-red-600"}>{formatDollars(s.pnl)}</span>
                          <span className="text-neutral-500 dark:text-neutral-400">{logs.filter((l) => l.msg.startsWith(s.name)).length} trades</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Two-column grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Trade log */}
                  <section className="lg:col-span-8 flex flex-col gap-2">
                    <h2 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">TRADE LOG • ES (S&P 500 E-mini)</h2>
                    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-4">
                      <ul className="space-y-3">
                        {logs.map((l, idx) => (
                          <li key={idx} className="font-mono">
                            <div className="text-xs text-neutral-800 dark:text-neutral-100">
                              <span className="text-neutral-500 dark:text-neutral-400 mr-2">{l.ts}</span>
                              {l.msg}
                            </div>
                            <div className="mt-1 pl-6 text-xs text-neutral-500 dark:text-neutral-500">Bullish bias, pullback to OB, CHoCH up confirmation, 0.5% risk.</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  {/* Right panels */}
                  <section className="lg:col-span-4 flex flex-col gap-3">
                    {/* HTF */}
                    <div className="flex flex-col gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">HIGH TIMEFRAME</h3>
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3">
                        <div className="space-y-2">
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Bias</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{htf.bias}</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Structure</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{htf.structure}</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>ATR</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{htf.atr}</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Next bar</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{Math.ceil(htf.nextBarEtaSec)}s</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 mt-2 pt-2 border-t border-neutral-200 dark:border-neutral-700">
                            <span className="text-neutral-500 dark:text-neutral-400">{htf.lastBos}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Risk Budget */}
                    <div className="flex flex-col gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">RISK BUDGET</h3>
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3">
                        <div className="space-y-2">
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Daily Used</span>
                            <span className={risk.dailyUsed < risk.dailyBudget * 0.5 ? "text-green-600" : risk.dailyUsed < risk.dailyBudget * 0.8 ? "text-yellow-600" : "text-red-600"}>
                              {risk.dailyUsed.toFixed(2)}% / {risk.dailyBudget.toFixed(2)}%
                            </span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Per-Trade</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{risk.perTrade}%</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Kill Switch</span>
                            <span className={risk.killSwitch ? "text-red-600" : "text-green-600"}>
                              {risk.killSwitch ? "ACTIVE" : "OFF"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Active Zones */}
                    <div className="flex flex-col gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">ACTIVE ZONES</h3>
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3">
                        {zones.length === 0 ? (
                          <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400">No active zones</div>
                        ) : (
                          <div className="space-y-2">
                            {zones.map((z, idx) => (
                              <div key={idx} className="font-mono text-xs">
                                <div className="flex justify-between text-neutral-800 dark:text-neutral-100">
                                  <span>{z.type}</span>
                                  <span>{z.price.toFixed(2)}</span>
                                </div>
                                <div className="flex gap-2 mt-0.5 text-neutral-500 dark:text-neutral-400">
                                  <span>{z.touches}x</span>
                                  <span className={z.fresh ? "text-green-600" : "text-yellow-600"}>
                                    {z.fresh ? "fresh" : "tapped"}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Session */}
                    <div className="flex flex-col gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">SESSION METRICS</h3>
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3">
                        <div className="space-y-2">
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Total PnL</span>
                            <span className={(session.realizedPnl + session.unrealizedPnl) >= 0 ? "text-green-600" : "text-red-600"}>{formatDollars(session.realizedPnl + session.unrealizedPnl)}</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Realized R</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{(session.realizedPnl / 50).toFixed(2)}R</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Total Trades</span>
                            <span className="text-neutral-900 dark:text-neutral-100">{session.totalTrades}</span>
                          </div>
                          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 flex justify-between">
                            <span>Started</span>
                            <span className="text-neutral-900 dark:text-neutral-100" suppressHydrationWarning>{session.startedAt ? new Date(session.startedAt).toLocaleTimeString() : "—"}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Positions */}
                    <div className="flex flex-col gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">ACTIVE POSITIONS</h3>
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3">
                        {positions.length === 0 ? (
                          <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400">No active positions</div>
                        ) : (
                          <table className="w-full font-mono text-xs">
                            <thead>
                              <tr className="text-left text-neutral-600 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-700">
                                <th className="pb-2 pr-4">Symbol</th>
                                <th className="pb-2 pr-4">Side</th>
                                <th className="pb-2 pr-4 text-right">Qty</th>
                                <th className="pb-2 text-right">Avg</th>
                              </tr>
                            </thead>
                            <tbody>
                              {positions.map((p) => (
                                <tr key={p.symbol} className="text-neutral-800 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800/50">
                                  <td className="py-2 pr-4">{p.symbol}</td>
                                  <td className="py-2 pr-4">
                                    <span className={p.side === "LONG" ? "text-green-600" : "text-red-600"}>
                                      {p.side === "LONG" ? "Long" : "Short"}
                                    </span>
                                  </td>
                                  <td className="py-2 pr-4 text-right">{p.qty}</td>
                                  <td className="py-2 text-right">{p.avgPrice.toFixed(2)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>

                    {/* SITREP */}
                    <div className="flex flex-col gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">SITREP</h3>
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 p-3">
                        {loadingSummary ? (
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                          </div>
                        ) : (
                          <p className="font-mono text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
                            {bookSummary}
                          </p>
                        )}
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>

            {/* Status bar */}
            <div className="px-4 py-3 flex items-center justify-between flex-shrink-0">
              <div className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 flex gap-4">
                <span>Status: <span className="text-green-600">Connected</span></span>
                <span>RPC Latency: 12ms</span>
                <span>Exchange: CME</span>
              </div>
              <div className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">TypeScript Runtime • Next.js 15.5.4</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}