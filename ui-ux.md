# Standard Agents UI/UX Guide

This captures the terminal design language, constraints, and reusable component abstractions for future Standard Agents UIs.

## Design Principles
- Terminal‑first: text‑dominant, monospaced, macOS‑terminal aesthetic.
- Contained shell: fixed terminal height; inner panes flex/scroll within (shell never grows with content).
- One‑scroll rule: only the main work area scrolls; inner panes may scroll if explicitly designed to.
- Neutral hierarchy: quiet backgrounds and borders; emphasis via weight/contrast, not saturation.
- Robust under load: dense data with clear rhythm and readable micro‑type.
- Clear state: live/idle, long/short, gain/loss are obvious (color + micro‑icons).

## Layout Architecture
- Shell (Card)
  - max‑width: 1100–1400px (current 1100px)
  - height: 80–90vh (current 85vh)
  - flex‑col: [chrome, toolbar, main (flex‑1/overflow‑auto), status]
- Chrome: traffic lights (red/yellow/green); bottom border
- Toolbar: left title + live dot; center status/date; right shortcuts
- Main (scroll container): stack [agents strip, two‑column area]
  - Agents: horizontal scroll cards (w‑64)
  - Two‑column: left trade log; right stacked panels
- Status bar: connection, latency, venue, runtime

## Flex/Scroll Constraints (critical)
- Use flex‑col on shell; chrome/toolbar/status are flex‑shrink‑0; main is flex‑1 overflow‑auto.
- Any parent of a scrolling child must set `min-h-0`.
- Scrollable panel pattern: `flex flex-col`; header `flex-shrink-0`; body `flex-1 overflow-auto`; optional sticky header.
- Avoid vh heights inside panels; only size the shell.

## Panels
- Agents strip
  - Card shows: name, status dot (green trading / yellow scanning / gray idle), strategy, RR, PnL, trades
  - Horizontal scroll at all sizes if overflow
- Trade log (left)
  - Monospaced list; each row: timestamp, action line; compact “why” line below
- Right side (stacked)
  - High Timeframe: bias, structure, ATR, next bar, last BoS/CHoCH note
  - Risk Budget: daily used/budget (color thresholds), per‑trade, kill switch
  - Active Zones: demand/supply OBs, price, touches, freshness
  - Session Metrics: PnL, realized R, total trades, started
  - Active Positions: table; sticky header when scrolling; side colored; qty/avg right‑aligned

## Typography & Color
- Monospace for data and labels; small sizes with ample line‑height
- Backgrounds: light (#fff/#fafafa) and dark (neutral‑900)
- Borders: neutral‑200 (light), neutral‑800 (dark)
- Positive/negative: green‑600/red‑600; caution: yellow‑600
- Text: primary neutral‑900/neutral‑100; secondary neutral‑500

## Responsive Rules
- Agents strip remains a horizontal scroller
- Two‑column: 1col on mobile; lg: 8/4 split on desktop
- Status bar always visible; shell is the only outer scroller

## Component Abstractions
### TerminalShell
```ts
interface TerminalShellProps {
  width?: number;      // px max width (default 1100)
  heightVh?: number;   // shell height in vh (default 85)
  children: React.ReactNode;
}
```
Provides Card shell, chrome, toolbar slot, main scroll container, status slot.

### WindowChrome
```ts
interface WindowChromeProps { className?: string }
```
Three traffic lights; bottom border.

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
  status: "idle" | "scanning" | "trading";
  pnl: number;
  trades: number;
}
interface AgentsStripProps { agents: AgentCardData[] }
```

### TradeLog
```ts
interface TradeLogItem { ts: string; text: string; why?: string }
interface TradeLogProps { items: TradeLogItem[] }
```

### HighTimeframePanel
```ts
interface HTFProps {
  bias: "Bullish" | "Bearish" | "Neutral";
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
type Side = "LONG" | "SHORT";
interface PositionRow { symbol: string; side: Side; qty: number; avg: number }
interface PositionsProps { rows: PositionRow[] }
```
Sticky header when scrollable; right‑align numerics; color side.

### StatusBar
```ts
interface StatusBarProps {
  connected: boolean;
  latencyMs?: number;
  venue?: string;
  runtime?: string; // e.g., "Next.js 15.5.4"
}
```

## Interaction & Shortcuts
- Global: ⌘+A Agent, ⌘+P Profit, ⌘+M Markets, ⌘+H Help
- Agent card click: filter/highlight related log rows
- Kill switch toggle: confirm modal (Enter/Esc)

## Accessibility
- Semantic headings/tables; sticky header contrast meets AA
- Decorative chrome is aria-hidden; live log region uses `aria-live="polite"`

## Performance
- Batch/log debouncing; memoize panels
- Virtualize long lists (log/positions) when needed

## Theming
- Use CSS variables for neutrals; support light/dark modes
- No ad‑hoc colors—use tokenized palette

## Content Rules
- Compact labels (Bias, ATR, Next bar); units consistent (s, R, %)
- Right‑align numerics; concise, declarative “why” lines

## Example Composition (pseudo)
```tsx
<TerminalShell width={1100} heightVh={85}>
  <WindowChrome />
  <Toolbar title="$ Standard Agents" status={<Clock/>} actions={<Shortcuts/>} />
  <main className="flex-1 overflow-auto">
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

## QA Checklist
- Shell height fixed; inner panels flex/scroll as designed
- Right column never clipped; shortcuts visible without scrolling shell
- Numeric columns right‑aligned; side colored; sticky header works
- Light/dark contrast AA+; no layout shift at 1s updates
