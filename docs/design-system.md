# Standard Agents Design System

A practical, implementation‑ready reference for building UIs that match the Standard Agents terminal aesthetic.

## 1) Foundations

### 1.1 Typography
- Monospace for all data and labels (Geist Mono or system mono)
- Sizes (rem): xs 0.75 · sm 0.8125 · base 0.875 · md 1.0 · lg 1.125
- Line‑height 1.4–1.6 for dense lists; 1.2 for headings; weights 400/500/600

### 1.2 Color tokens
```
--sa-bg:            #ffffff
--sa-bg-muted:      #fafafa
--sa-fg:            #0a0a0a
--sa-fg-muted:      #7a7a7a
--sa-border:        #e5e5e5
--sa-positive:      #16a34a  /* green-600 */
--sa-negative:      #dc2626  /* red-600 */
--sa-caution:       #ca8a04  /* yellow-600 */
/* dark */
--sa-bg-dark:       #0a0a0a
--sa-bg-muted-dark: #111113
--sa-fg-dark:       #f5f5f5
--sa-fg-muted-dark: #a3a3a3
--sa-border-dark:   #2a2a2a
```

### 1.3 Spacing & Radius
- Spacing (px): 4, 6, 8, 10, 12, 16, 20, 24
- Card padding: 12–16; inter‑panel gap: 12–16; radius: 10–12 (cards), 6 (chips)

### 1.4 Indicators
- Status dots 6–8px: green (trading), yellow (scanning), gray (idle)

## 2) Layout

### 2.1 Terminal Shell
- max‑width 1100–1400px (default 1100), height 85vh
- flex‑col: Window chrome → Toolbar → Main (flex‑1 overflow‑auto) → Status bar

### 2.2 Main Area
- Stack: Agents strip (horizontal scroll) + Two‑column grid
- Grid: `grid-cols-1 lg:grid-cols-12`
  - Left `lg:col-span-8`: Trade log
  - Right `lg:col-span-4`: Stacked panels
- Critical: any ancestor of scrollable content sets `min-h-0`

## 3) Component APIs

### WindowChrome
- Three traffic lights; decorative (`aria-hidden="true"`)

### Toolbar
```ts
interface ToolbarProps {
  title: string;             // "$ Standard Agents"
  status?: React.ReactNode;  // date/time or env
  actions?: React.ReactNode; // shortcuts
}
```

### AgentsStrip / AgentCard
```ts
interface AgentCardData {
  id: string;
  name: string;
  strategy: string;
  status: 'idle'|'scanning'|'trading';
  pnl: number;
  trades: number;
}
interface AgentsStripProps { agents: AgentCardData[] }
```
- Card width ~256px; shows name, dot, strategy, RR text, PnL (colored), trades

### TradeLog
```ts
interface TradeLogItem { ts: string; text: string; why?: string }
interface TradeLogProps { items: TradeLogItem[] }
```
- Row 1: timestamp + action; Row 2: concise “why” line

### HighTimeframePanel
```ts
interface HTFProps {
  bias: 'Bullish'|'Bearish'|'Neutral';
  structure?: string;
  atr: number;
  nextBarSec: number;
  lastBos?: string;
}
```

### RiskBudgetPanel
```ts
interface RiskBudgetProps {
  dailyBudgetPct: number;
  dailyUsedPct: number;
  perTradePct: number;
  killSwitch: boolean;
}
```
- Color thresholds: green <50%, yellow <80%, else red

### ZonesPanel
```ts
interface Zone { type: string; price: number; touches: number; fresh: boolean }
interface ZonesProps { zones: Zone[] }
```

### SessionMetricsPanel
```ts
interface SessionMetricsProps {
  totalPnl: number;
  realizedR?: number;
  totalTrades: number;
  startedAt: number; // epoch ms
}
```

### PositionsPanel
```ts
type Side = 'LONG'|'SHORT';
interface PositionRow { symbol: string; side: Side; qty: number; avg: number }
interface PositionsProps { rows: PositionRow[] }
```
- Sticky header when scrollable; right‑align qty/avg; green Long, red Short

### StatusBar
```ts
interface StatusBarProps {
  connected: boolean;
  latencyMs?: number;
  venue?: string;
  runtime?: string;
}
```

## 4) Behavioural Rules
- Shell sized once; inner panes flex/scroll; avoid vh inside panels
- Use `min-h-0` on parents of scrollable children
- Batch updates; debounce log; virtualize long lists if needed
- Shortcuts: ⌘+K Palette, ⌘+S Strategies, ⌘+P Profit, ⌘+M Markets, ⌘+T Trading, ⌘+G Glossary

## 5) Theming
- Implement tokens as CSS variables; swap sets for light/dark
- Avoid ad‑hoc colors; only token values

## 6) Content
- Compact labels (Bias, ATR, Next bar); consistent units (s, R, %, $)
- Right‑align numerics; keep “why” lines brief and declarative

## 7) QA Checklist
- Shell height fixed; main scrolls; right column never clipped
- Agents strip scrolls horizontally when overflowing
- Positions table scrolls with sticky header; numerics right‑aligned
- AA+ contrast in both themes; no layout shift at 1s cadence

## 8) Example Composition
```tsx
<TerminalShell width={1100} heightVh={85}>
  <WindowChrome />
  <Toolbar title="$ Standard Agents" status={<Clock/>} actions={<Shortcuts/>} />
  <main className="flex-1 overflow-auto min-h-0">
    <AgentsStrip agents={agents} />
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section className="lg:col-span-8"><TradeLog items={logItems}/></section>
      <section className="lg:col-span-4 space-y-3">
        <HighTimeframePanel {...htf}/>
        <RiskBudgetPanel {...risk}/>
        <ZonesPanel zones={zones}/>
        <SessionMetricsPanel {...session}/>
        <PositionsPanel rows={positions}/>
      </section>
    </div>
  </main>
  <StatusBar connected latencyMs={12} venue="CME" runtime="Next.js 15.5.4" />
</TerminalShell>
```
