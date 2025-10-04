# Execution & Risk Copilot (SMC‑Aligned)

Scope: 5m, 15m, 1H, 4H, D (non‑HFT). The copilot turns trader intent and SMC rules into consistent, guarded execution.

## First principles (from SMC)
- Structure over indicators: trade market structure, not lagging signals.
- Multi‑timeframe confluence: HTF defines context/bias; LTF times entries.
- Institutional perspective: focus on liquidity, zones, and displacement.
- Confirmation discipline: BoS/CHoCH triggers at appropriate TF; avoid premature entries.
- Risk first: stops at logical structure; position size by distance/ATR; rule‑based drawdown caps.

## Inputs
- OHLCV bars for D/4H/1H/15m/5m (aligned, no lookahead).
- SMC features:
  - Swing highs/lows; internal/external structure
  - BoS (Break of Structure) and CHoCH (Change of Character)
  - Order Blocks (refined to wick if desired); supply/demand zones with decay
  - Liquidity pools: equal highs/lows, session H/L, previous day/week H/L
  - (Optional) FVG/imbalances; premium/discount of current range
- Volatility and session context: ATR, session clock, day‑of‑week/time filters
- Calendar/events: blackout windows or size reductions around high‑impact news
- Risk policy: per‑trade risk %, daily DD, max concurrent positions, per‑symbol caps
- Optional DOM: entry/placement refinement and live slippage monitoring (not a primary signal)

## Agents (deterministic, MTF‑aware)
- BiasAgent (D/4H)
  - Determine directional bias and regime (trend/range) via structure and displacement
  - Mark HTF zones (order blocks, previous H/L) and premium/discount ranges
  - Emit risk budget per session and do‑not‑trade windows (events)
- SetupAgent (1H/15m)
  - Identify setups aligned to bias: e.g., pullback to HTF OB, liquidity sweep into zone, displacement away
  - Score zones (freshness, times tapped, displacement strength, proximity to liquidity)
  - Validate confluence across TFs (HTF bias + ITF setup)
- TriggerAgent (15m/5m)
  - Wait for LTF confirmation: CHoCH/BOS, engulf, SFP (liquidity sweep + close back in range)
  - Select stop location at structural invalidation; compute R distance and quality
  - Gate by session/time filters and event windows
- ExecutionAgent
  - Place stop‑limit or limit entries; manage OCO brackets (TP/SL)
  - Partial scale‑outs (e.g., 1R, 2R); trail by structure or ATR once R≥1
  - Replace/cancel on invalidation; respect slippage/venue state
- RiskAgent
  - Enforce policy‑as‑code: max DD, per‑trade risk, max concurrent, correlation caps
  - News blackouts; reduce size or block around events; kill switch on breach
- Orchestrator
  - Runs on bar close for each TF; schedules agents; handles retries/failures

## Strategy logic (reference playbooks)
- Pullback to HTF OB
  - Bias long; price returns to HTF demand OB; LTF CHoCH up → enter with stop below invalidation
  - TP laddered at 1R/2R; trail after 1R; cancel if BOS against or zone invalidates
- Liquidity sweep + displacement
  - Bias long; sweep equal lows or prior session low into demand; strong displacement; LTF confirms → enter
- Breakout with structure confirmation
  - Bias aligns; 1H range breaks with displacement; retest; LTF confirms → stop‑limit at retest

## SMC detectors (implementation notes)
- Swing structure: fractal pivots (e.g., 2‑2 or 3‑3 lookback) per TF
- BoS/CHoCH: confirmed only after candle close beyond prior swing; tag with TF and swing id
- Order blocks: last opposing candle prior to displacement; refine to wick; track taps; decay after N touches or deep mitigation
- Liquidity: detect equal highs/lows (within tick threshold); tag session/PDH/PDL/weekly H/L
- Fair value gaps (optional): three‑candle gap; consider as support/resistance in confluence score
- Range premium/discount: midline and zones for value perception

## Execution rules
- Entry only when HTF bias + setup + LTF trigger align
- Order type
  - Pullback: limit at zone or refined OB; protective stop beyond invalidation
  - Breakout: stop‑limit above/below level; cancel if no follow‑through by M bars
- Sizing: risk % of equity; size = risk / (entry – stop); floor/ceiling on size; ATR multiplier cap
- OCO: TP targets at 1R/2R (configurable); trail stop once R≥1; time‑based exit if no progress
- Slippage and venue: apply per‑instrument slippage model; block if venue degraded

## Risk & governance
- Daily DD limit (e.g., 2–3%), per‑trade risk (e.g., 0.25–1.0%), max concurrent positions
- Per‑symbol exposure caps; correlation buckets to avoid clustered risk
- Event policy: blackout X minutes pre/post high‑impact news; optional size reduction
- Overnight policy: explicit; gap risk handling; futures roll rules
- Change control: versioned configs; review + approve; paper/live environments

## Backtest & simulation (trustworthy)
- Bar‑based, event‑driven engine (5m/15m/1H/4H/D) with strict no‑lookahead
- Fill models: stop/limit fill if bar high/low crosses; slippage by ATR fraction; time‑in‑force modeling
- Zone lifecycle: touch count, decay, invalidation; mitigate multiple touches
- Walk‑forward evaluation and OOS; parameter sweeps bounded by risk constraints
- Drift check: compare backtest vs paper/live (slippage, win rate, R distribution)

## Observability & explainability
- Log each decision with: TFs, BoS/CHoCH ids, zone id, liquidity context, risk calc, expected R
- Session metrics: risk used vs budget, realized/unrealized R, DD, win rate, average R, time‑in‑trade
- Incidents: policy violation, missed fill, excessive slippage, event blackout breach

## UI & shortcuts (terminal‑first)
- Agents strip: bias/setup state, realized R, next bar ETA
- Trade log: bar‑timestamped actions with rationale
- Panels: watchlist/HTF summary, session metrics, positions; DOM optional for entry context
- Shortcuts: ⌘+E edit config • ⌘+S start/stop • ⌘+M markets • ⌘+R reset • ⌘+H help

## API surface (minimal)
- POST /agents, /risk‑policies (versioned configs)
- POST /sessions/start|stop; POST /orders/place|cancel
- GET /metrics/session, /incidents, /logs

## KPIs
- Realized R, expectancy, win rate, average R, time‑in‑trade
- Slippage vs model; percent trades respecting blackout; DD and recovery time
- Drift metrics (backtest → paper → live)

## Assumptions & non‑goals (v1)
- Non‑HFT; decisions at bar close/open; DOM optional for placement only
- Deterministic rules; no ML predictions in v1; LoRA for explanations/config diffs only
- One instrument group (e.g., ES/NQ); expand after parity across envs

## Glossary (SMC)
- BoS: Break of Structure (confirm move beyond prior swing in trend direction)
- CHoCH: Change of Character (first opposing break suggesting reversal/transition)
- Order Block (OB): last opposing candle prior to displacement; candidate zone
- Liquidity: areas of clustered stops (equal highs/lows, prior session/week extremes)
- Premium/Discount: price relative to range midline guiding value perception
