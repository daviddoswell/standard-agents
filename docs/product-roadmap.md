# Standard Agents Product Roadmap

## Vision

**Standard Agents: AI Copilot for Algorithmic Trading**

We provide rule-based algorithmic trading with natural language control. Traders get the reliability and transparency of deterministic algorithms with the usability of AI.

### Product Definition

**Algorithmic Trading System** (SMC-based) + **AI Copilot Interface**

**What is Algorithmic Trading?**  
Using algorithms (step-by-step computational procedures) to make trading decisions automatically, as opposed to discretionary trading where a human decides each trade in the moment.

**Our System is Algorithmic Because:**
1. **Market structure detection** - Algorithms identify swing highs/lows, BoS, CHoCH
2. **Zone identification** - Algorithms detect order blocks, liquidity pools, FVGs  
3. **Entry/exit logic** - Algorithms evaluate HTF bias + setup + LTF trigger conditions
4. **Risk calculations** - Algorithms compute position size, stop placement, R multiples
5. **Execution** - Algorithms place/manage orders based on pre-programmed rules

The fact that our algorithms implement SMC methodology (vs. moving average crossovers) doesn't make it any less algorithmic. We're encoding trading expertise into deterministic code that executes automatically.

**What it's NOT**:
- ❌ Discretionary trading (human decides each trade in the moment)
- ❌ AI-driven trading (LLM makes trading decisions)
- ❌ "Agentic" AI trading autonomously

**What it IS**:
- ✅ Rule-based algorithmic trading (deterministic, backtestable)
- ✅ AI Copilot explains decisions in plain English
- ✅ Natural language control ("start strategy X", "why this trade?")
- ✅ Transparent, auditable logic

### Regulatory Classification

**From a regulatory perspective:** This is **algorithmic/automated trading**. The AI Copilot doesn't change that classification—it's purely a UI/explanation layer. Trading decisions are made by pre-programmed rules, not human discretion in the moment and not by AI.

**Why this matters:**
- Regulators understand and have frameworks for algorithmic trading
- Clear audit trail: algorithm → decision → execution
- No regulatory gray area around "AI making trades"
- Standard compliance requirements for automated trading systems

### Core Principles
- **Structure over indicators**: Trade market structure, not lagging signals
- **Multi-timeframe confluence**: HTF defines context/bias; LTF times entries
- **Institutional perspective**: Focus on liquidity, zones, and displacement
- **Confirmation discipline**: BoS/CHoCH triggers at appropriate TF; avoid premature entries
- **Risk first**: Stops at logical structure; position size by distance/ATR; rule-based drawdown caps

### Target Market

**Primary**: Active futures traders (ES, NQ, CL, GC) on 5m to daily timeframes

**User Profile**:
- Understand SMC concepts (order blocks, liquidity, structure)
- Currently trading manually or want to automate their approach
- Want algorithmic execution without learning to code
- Need transparency and explainability for every trade
- Require strict risk controls and backtesting

**What they want**:
- Run algorithmic SMC strategies without coding
- Control algorithms with natural language
- Understand every trade decision in plain English
- Trust transparent, backtestable logic with their capital
- Start with paper trading and graduate to live execution

### Value Proposition

**The Problem**: Active traders have two bad options:
1. **Discretionary trading** (manual execution, exhausting, emotional, inconsistent)
2. **Black-box algorithms** (unexplainable, untrustworthy, no control)

**Our Solution**: Transparent algorithmic trading + AI Copilot interface
- **Trading layer**: Rule-based algorithms, fully backtestable, transparent logic
- **Interface layer**: AI Copilot explains everything in plain English, accepts natural language commands
- **Result**: Trust the algorithms with your money, control them like a colleague

**Tagline**: Trust code with money, talk to it like a colleague

---

## Trading Strategies

### Strategy 1: Pullback to HTF Order Block
- **Setup**: Price returns to high-timeframe demand/supply zone
- **Entry**: Lower timeframe Change of Character (CHoCH) in trend direction
- **Stop**: Below/above zone invalidation level
- **Target**: 1R partial, 2R full; trail after 1R achieved
- **Cancel**: If opposing Break of Structure or zone invalidates

### Strategy 2: Liquidity Sweep + Displacement
- **Setup**: Sweep of equal lows/highs or prior session extremes into zone
- **Entry**: Strong displacement away from zone + LTF confirmation
- **Stop**: Beyond swept liquidity level
- **Target**: Laddered exits at 1R, 2R; trail stop
- **Cancel**: If price returns below/above displacement candle

### Strategy 3: Breakout with Structure Confirmation
- **Setup**: 1H range with clear boundaries; bias aligns
- **Entry**: Displacement break + retest of level + LTF confirmation
- **Stop**: Inside range (failed breakout)
- **Target**: Measured move or structure-based; trail
- **Cancel**: No follow-through within M bars

---

## Terminal Interface Features

### Core Components (When Functional)

#### Strategy Strip
- Horizontal scrollable cards showing all active strategy instances
- Each card displays: strategy name, status (idle/scanning/trading), P&L, trade count
- Real-time status indicators (green dot = trading, yellow = scanning, gray = idle)
- Risk/reward ratio and tick value per strategy

#### Trade Log Panel
- Chronological list of all strategy actions with timestamps
- Two-line format: action + rationale
- Example: "Liquidity-Provision BUY 2 ESZ4 @ 5024.50" → "Bullish bias, pullback to OB, CHoCH up confirmation, 0.5% risk"
- Auto-scroll with pause-on-hover
- Filter by strategy, symbol, or action type
- Each log entry linkable to AI Copilot explanation

#### High Timeframe Panel
- Current bias (Bullish/Bearish/Neutral)
- Market structure assessment
- ATR (Average True Range)
- Next bar close countdown
- Last significant BoS/CHoCH event

#### Risk Budget Panel
- Daily risk used vs. budget (color-coded: green <50%, yellow <80%, red >80%)
- Per-trade risk percentage
- Kill switch status (OFF/ACTIVE)
- Current drawdown percentage

#### Active Zones Panel
- List of monitored order blocks and liquidity areas
- Each zone: type, price level, touch count, freshness status
- Visual indication of zone quality (fresh vs. tapped)

#### Session Metrics Panel
- Total P&L (realized + unrealized)
- Realized R (risk units gained/lost)
- Total trades executed
- Session start time
- Win rate and average R

#### Active Positions Panel
- Table view of current futures positions
- Columns: Symbol, Side (Long/Short), Qty, Avg Price
- Color-coded sides (green = long, red = short)
- Sortable and filterable

#### Status Bar
- Connection status (Connected/Disconnected)
- RPC latency to exchange
- Current exchange/venue
- Runtime environment indicator

#### Command Palette & Keyboard Shortcuts

**The Command Palette IS the AI Copilot Interface**

One unified interface (think Raycast, Linear, GitHub) that handles:
- Quick actions (deterministic commands)
- Natural language queries (AI-powered)
- Structured confirmations
- Inline results

**Shortcuts:**
- `⌘+K` Main command palette (general context)
- `⌘+S` Palette pre-filtered to "strategies" context
- `⌘+P` Palette pre-filtered to "performance" context
- `⌘+M` Palette pre-filtered to "markets" context
- `⌘+T` Start or stop all trading strategies
- `⌘+E` Palette pre-filtered to "configuration" context
- `⌘+G` Open glossary (trading terminology)
- `⌘+H` Palette pre-filtered to "help" context

**All shortcuts open the same palette** with different default contexts.

**Example Interactions:**

*Quick Action (No AI):*
```
⌘+S → "start liquidity-provision" → [Execute]
```

*Natural Language (AI):*
```
⌘+K → "why did Gamma take that trade at 1:29?"
→ [AI explains with full SMC context]
```

*Configuration (AI + Confirmation):*
```
⌘+E → "make my risk more conservative"
→ AI proposes: 0.5% → 0.25%
→ [Preview changes] → [Confirm] [Cancel]
```

---

## Technical Architecture

### Frontend Stack
- **Framework**: Next.js 15.5.4 (App Router)
- **Language**: TypeScript 5
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Components**: Shadcn/ui (Button, Card, Input, ScrollArea, Separator)
- **Icons**: Lucide React
- **State Management**: React hooks + Context API (expand to Zustand if needed)
- **Real-time Updates**: WebSocket connection to backend

### Backend Stack
- **BaaS Platform**: Supabase
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime subscriptions
- **Storage**: Supabase Storage (for logs, exports, backups)
- **Edge Functions**: Supabase Edge Functions (Deno runtime)
- **AI Integration**: Anthropic Claude API + Vercel AI SDK

### System Architecture

**Core Philosophy**: Rule-based algorithmic trading + AI Copilot interface

```
┌─────────────────────────────────────────────────────────┐
│                    AI Copilot Layer                     │
│        (Interface/Explanation - NOT trading)            │
│  • "Start the liquidity provision strategy on ES"       │
│  • "Why did we enter that trade at 5024?"               │
│  • "Show me my risk exposure"                           │
│  • "Adjust my per-trade risk to 0.75%"                  │
└─────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────┐
│           Algorithmic Trading System (Rules)             │
│             (Makes ALL trading decisions)                │
├─────────────────────────────────────────────────────────┤
│  Market Structure Engine (Algorithms)                   │
│  • SMC Detection: BoS, CHoCH, Order Blocks             │
│  • Multi-timeframe Analysis                             │
│  • Zone Lifecycle Management                            │
├─────────────────────────────────────────────────────────┤
│  Strategy Modules (Algorithms)                          │
│  • Liquidity Provision Strategy                         │
│  • Mean Reversion Strategy                              │
│  • Breakout Strategy                                    │
│  • Pullback to Order Block Strategy                     │
├─────────────────────────────────────────────────────────┤
│  Risk Engine (Algorithms)                               │
│  • Position Sizing                                      │
│  • Drawdown Monitoring                                  │
│  • Kill Switch                                          │
├─────────────────────────────────────────────────────────┤
│  Execution Engine (Algorithms)                          │
│  • Order Placement                                      │
│  • Position Management                                  │
│  • Slippage Tracking                                    │
└─────────────────────────────────────────────────────────┘
```

#### Algorithmic Trading System (Rule-Based)
- **Classification**: Automated/algorithmic trading (regulatory definition)
- **Written in**: TypeScript, pure algorithms
- **Decision-making**: Pre-programmed rules, not human discretion or AI
- **SMC Detection**: Algorithms identify BoS/CHoCH/zones
- **Trade Logic**: Rule-based (IF conditions THEN actions)
- **Backtestable**: Same inputs → same outputs (deterministic)
- **Why**: Speed, consistency, removes emotion, auditable

#### AI Copilot (Command Palette Interface)
- **Classification**: User interface / explanation layer (not trading)
- **Model**: Anthropic Claude Sonnet 4.5 via Tool Use API
- **UX Pattern**: Unified command palette (⌘+K), not separate chat interface
- **Role**: Makes algorithmic system accessible, does NOT make trades

**Capabilities:**

1. **Understanding** (read-only queries)
   - "Why did Gamma take that trade at 1:29?"
   - "Show win rate for Beta this week"
   - "What's my current risk exposure?"

2. **Configuration** (write with confirmation)
   - "Make my risk more conservative" → proposes changes → user confirms
   - "Adjust per-trade risk to 0.25%" → validates → applies

3. **Control** (emergency actions)
   - "Stop all strategies" → shows impact → confirms
   - "Close all positions" → lists positions → user confirms

4. **Analysis** (complex queries)
   - "Find similar trades to yesterday's CLF5 entry"
   - "Analyze my drawdown periods this month"

**Constraints:**
- Cannot create strategies dynamically (pre-built only)
- Cannot make trading decisions (strategies do that autonomously)
- Cannot open positions directly (only strategies can trade)

**Why**: Makes complex algorithms accessible without coding  
**Regulatory note**: AI Copilot is a UI layer; trading decisions remain algorithmic/rule-based

#### Command Palette Flow

```
User presses ⌘+K (or ⌘+S, ⌘+P, etc.)
    ↓
Command Palette opens (with context filter)
    ↓
User types: "why did Gamma trade at 1:29?"
    ↓
Frontend detects: Natural language (needs AI)
    ↓
Sends to /api/copilot with context
    ↓
Backend: Claude decides which tools to call
    ↓
Tool execution: query_trade(agent_id: "3", timestamp: "1:29")
    ↓
Retrieves: HTF bias, setup, trigger, SMC context
    ↓
Claude formats natural language explanation
    ↓
Streams response back to palette
    ↓
Palette displays inline with "View full details" link
```

**Quick Action Flow (No AI):**
```
User types: "start liquidity-provision"
    ↓
Frontend matches: Known command
    ↓
Executes directly via /api/strategies/start
    ↓
Palette shows: "✓ Liquidity Provision started"
```

#### Tool Categories

**Read-Only Tools** (Safe for LLM)
- `get_strategy_status` - Current state of all running strategies
- `get_position_details` - Open positions and P&L
- `explain_trade_decision` - Why a trade was taken (with full SMC context)
- `get_market_structure` - Current HTF/LTF structure, zones, bias
- `calculate_risk_reward` - R calculations for scenarios
- `get_session_metrics` - Performance stats
- `query_trade_history` - Filter past trades

**Write Tools** (Require user confirmation)
- `adjust_risk_policy` - Change risk parameters
- `start_strategy` / `stop_strategy` - Control strategy execution
- `close_position` - Exit a trade
- `update_strategy_config` - Modify strategy parameters

**Analysis Tools** (Complex queries)
- `backtest_strategy` - Run historical simulation
- `analyze_drawdown` - Identify drawdown causes
- `find_similar_trades` - Pattern matching in trade history

#### Implementation Details

**Technology Choices**:
- ✅ **Anthropic Claude API** (direct, via `@anthropic-ai/sdk`)
- ✅ **Vercel AI SDK** (`ai` package for streaming, React hooks)
- ✅ **Server-side execution** (API routes, never client-side)
- ❌ **NOT MCP** (designed for local tools, not web apps)
- ❌ **NOT heavy frameworks** (AutoGen, CrewAI - overkill)

**Security Model**:
- API keys stored in environment variables (never client-side)
- Tool execution happens server-side in API routes
- Write operations require explicit user confirmation
- Rate limiting on LLM calls (prevent abuse)
- Audit log of all AI-assisted actions

**Example Tool Definition**:
```typescript
const tools: Anthropic.Tool[] = [
  {
    name: "explain_trade",
    description: "Explain why a specific trade was taken with full SMC context",
    input_schema: {
      type: "object",
      properties: {
        strategy_id: { 
          type: "string", 
          description: "Strategy that took the trade (e.g., 'alpha', 'beta', 'gamma')" 
        },
        timestamp: {
          type: "string",
          description: "When the trade occurred (e.g., '1:29:25' or '2024-10-05T13:29:25Z')"
        }
      },
      required: ["strategy_id", "timestamp"]
    }
  },
  {
    name: "query_performance",
    description: "Query trading performance with filters",
    input_schema: {
      type: "object",
      properties: {
        setup_type: { type: "string", description: "Filter by setup (e.g., 'pullback-OB')" },
        date_range: { type: "string", description: "Time period (e.g., 'week', 'month')" },
        strategy_id: { type: "string", description: "Specific strategy or 'all'" }
      },
      required: []
    }
  }
];
```

**Interaction Patterns:**

**1. Understanding (Read-Only)**
```
⌘+K → "why did Gamma take that trade at 1:29:25?"
→ AI queries trade DB
→ Retrieves: HTF bias, setup (pullback to OB), trigger (CHoCH)
→ Explains in plain English
→ Shows inline in palette
```

**2. Configuration (Write with Confirmation)**
```
⌘+E → "make my risk more conservative"
→ AI interprets intent
→ Proposes: 0.5% → 0.25%, daily 2% → 1.5%
→ Shows preview: "Position sizes will reduce ~50%"
→ User confirms → System validates and applies
```

**3. Analysis (Complex Query)**
```
⌘+P → "show win rate for pullback setups this week"
→ AI queries: setup_type = "pullback-OB", date_range = "week"
→ Calculates: 12 trades, 8 wins, 67% win rate, avg R = 1.4
→ Presents formatted table with mini chart
```

**4. Emergency Control (Rare)**
```
⌘+K → "stop all strategies, NFP in 5 minutes"
→ Parses intent: halt all execution
→ Shows current: 3 open positions
→ Asks: "Close positions or leave running?"
→ User chooses → Executes → Confirms halt
```

**What AI Does NOT Do:**
- ❌ Create strategies dynamically
- ❌ Make trading decisions
- ❌ Open positions directly

**What AI DOES Do:**
- ✅ Natural language → validated actions
- ✅ Explain past decisions
- ✅ Query and analyze performance
- ✅ Emergency controls with confirmation

**Memory Strategy**:
- **Short-term**: Last 5 palette interactions (minimal context)
- **Long-term**: Vector embeddings of trade decisions (for "find similar trades")
- **Session**: Current positions, active strategies, risk budget (for context-aware responses)
- **No conversation history**: Each palette interaction is stateless (not a chatbot)

### Data Architecture

#### Core Tables (Supabase)
- `users` - User accounts and profiles
- `strategies` - Strategy module definitions and configurations
- `strategy_instances` - Running strategy instances per user
- `sessions` - Trading session metadata
- `trades` - Historical trade records with full SMC context
- `positions` - Current and closed positions
- `zones` - Order blocks and liquidity zones (state + history)
- `market_data` - OHLCV bars (5m, 15m, 1H, 4H, D)
- `market_structure` - Cached BoS/CHoCH/bias per timeframe
- `risk_policies` - Risk management rules per user/strategy
- `events` - Economic calendar and news events
- `decision_logs` - Detailed rationale for every trade
- `copilot_conversations` - Chat history with AI Copilot

#### External Services
- **Market Data Provider**: TBD (Polygon.io, IEX Cloud, or direct exchange feeds)
- **Broker Integration**: TBD (Interactive Brokers, TradeStation, NinjaTrader)
- **Economic Calendar**: TBD (Trading Economics API or similar)

### Strategy Runtime
- **Execution Model**: Event-driven, bar-based (non-HFT)
- **Orchestration**: Supabase Edge Functions triggered on bar close
- **State Management**: PostgreSQL + in-memory cache
- **Concurrency**: One orchestrator per timeframe; strategies run sequentially per instrument
- **Determinism**: Same inputs always produce same outputs (fully backtestable)

### Backtesting Engine
- **Approach**: Bar-based, event-driven with strict no-lookahead
- **Fill Models**: Stop/limit fill if bar high/low crosses; slippage by ATR fraction
- **Zone Lifecycle**: Touch count, decay, invalidation tracking
- **Validation**: Walk-forward optimization; out-of-sample testing

---

## Current Status Summary

### ✅ Complete (Phase 0)
- Landing page with typewriter animation
- Email waitlist capture and API
- Documentation and glossary pages
- Design system documentation
- High-fidelity terminal UI mockup (visual only)
- Project structure and component library
- Command palette with keyboard shortcuts
- Product roadmap with clear architecture

### ❌ Not Started
- Backend infrastructure (Supabase setup)
- Real market data integration
- SMC detection implementation
- Strategy module implementation
- Broker connections
- Trading execution logic
- Risk management system
- User authentication
- Database schema
- AI Copilot integration
- Backtesting engine

---

## Execution Roadmap

### Phase 0: Foundation & Setup ✅
- [x] Initialize Next.js project
- [x] Setup Tailwind CSS and design system
- [x] Create Shadcn/ui component library
- [x] Build landing page with waitlist
- [x] Create terminal UI mockup
- [x] Document design system
- [x] Create product roadmap
- [x] Build command palette with keyboard shortcuts
- [ ] Define API contracts
- [ ] Setup development workflow (Git, CI/CD)

### Phase 1: Core Backend Infrastructure
- [ ] Create Supabase project (production + staging)
- [ ] Design and implement database schema
- [ ] Setup Row Level Security (RLS) policies
- [ ] Implement Supabase Auth integration
- [ ] Create user registration and login flows
- [ ] Build user profile management
- [ ] Setup environment variables and secrets
- [ ] Create database migration system
- [ ] Implement basic API error handling
- [ ] Setup logging and monitoring (Supabase logs)

### Phase 2: Data & Market Integration
- [ ] Research and select market data provider
- [ ] Implement market data ingestion service
- [ ] Create OHLCV storage schema (multi-timeframe)
- [ ] Build data normalization pipeline
- [ ] Implement data validation and quality checks
- [ ] Setup real-time data subscription
- [ ] Create historical data backfill process
- [ ] Implement data replay for backtesting
- [ ] Add economic calendar integration
- [ ] Build data monitoring dashboard

### Phase 3: SMC Detection & Analysis (Market Structure Engine)
- [ ] Implement swing structure detection (fractal pivots)
- [ ] Build BoS (Break of Structure) detector
- [ ] Build CHoCH (Change of Character) detector
- [ ] Implement order block identification
- [ ] Create liquidity pool detector (equal highs/lows)
- [ ] Build FVG (Fair Value Gap) identification
- [ ] Implement premium/discount range calculation
- [ ] Create zone lifecycle management (touches, decay)
- [ ] Build multi-timeframe structure alignment
- [ ] Add ATR and volatility calculations
- [ ] Test all detectors with historical data
- [ ] Build market structure caching layer

### Phase 4: Strategy System Core Implementation
- [ ] Design strategy module interface and lifecycle
- [ ] Implement Strategy base class
- [ ] Build BiasEngine (D/4H timeframe analysis)
- [ ] Build SetupEngine (1H/15m opportunity detection)
- [ ] Build TriggerEngine (15m/5m entry confirmation)
- [ ] Build ExecutionEngine (order placement and management)
- [ ] Build RiskEngine (policy enforcement)
- [ ] Implement Orchestrator (strategy coordination)
- [ ] Create strategy configuration system
- [ ] Build strategy state persistence
- [ ] Implement strategy module communication protocol
- [ ] Add comprehensive decision logging

### Phase 5: Trading Execution
- [ ] Research and select broker(s) for integration
- [ ] Implement broker API client (paper trading)
- [ ] Build order management system
- [ ] Implement order types (market, limit, stop-limit)
- [ ] Create OCO (One-Cancels-Other) bracket logic
- [ ] Build position tracking system
- [ ] Implement partial exit logic
- [ ] Create trailing stop algorithm
- [ ] Add order cancellation and replacement
- [ ] Build slippage tracking and modeling
- [ ] Implement fill confirmation and reconciliation
- [ ] Test full order lifecycle in paper mode

### Phase 6: Risk Management System
- [ ] Implement position sizing calculator
- [ ] Build per-trade risk enforcement
- [ ] Create daily drawdown monitoring
- [ ] Implement maximum concurrent position limits
- [ ] Build per-symbol exposure caps
- [ ] Create correlation tracking and limits
- [ ] Implement news blackout system
- [ ] Build event-based size reduction
- [ ] Create kill switch mechanism
- [ ] Implement breach notification system
- [ ] Build risk policy versioning
- [ ] Add risk analytics dashboard

### Phase 7: Strategy Implementation
- [ ] Implement Strategy 1: Pullback to HTF Order Block
- [ ] Implement Strategy 2: Liquidity Sweep + Displacement
- [ ] Implement Strategy 3: Breakout with Structure Confirmation
- [ ] Create strategy parameter optimization framework
- [ ] Build strategy backtesting pipeline
- [ ] Implement walk-forward optimization
- [ ] Create strategy performance analytics
- [ ] Build strategy comparison tools
- [ ] Add custom strategy builder (future)

### Phase 8: Terminal UI - Make It Live
- [ ] Connect terminal to real backend data
- [ ] Implement WebSocket connection for real-time updates
- [ ] Build strategy strip with live data
- [ ] Implement real-time trade log
- [ ] Connect HTF panel to live market structure
- [ ] Build live risk budget tracking
- [ ] Implement active zones display with real data
- [ ] Create live session metrics
- [ ] Build active positions table with real data
- [ ] Implement status bar with connection monitoring
- [ ] Add error handling and reconnection logic
- [ ] Implement keyboard shortcuts functionality
- [ ] Build strategy control panel (start/stop/configure)
- [ ] Create markets overview page
- [ ] Build command palette integration

### Phase 9: AI Copilot Integration (Command Palette)
- [ ] Install and configure Anthropic SDK (`@anthropic-ai/sdk`)
- [ ] Install Vercel AI SDK (`ai` package)
- [ ] Create `/api/copilot` route for LLM interactions
- [ ] Design and implement tool schemas (TypeScript types)

**Command Palette Architecture:**
- [ ] Redesign command palette as hybrid interface (quick actions + AI)
- [ ] Implement context-aware palette (strategies, performance, config, help)
- [ ] Build quick action system (no AI needed for common tasks)
- [ ] Add natural language input field with AI detection
- [ ] Implement streaming responses inline in palette
- [ ] Build structured confirmation UI for write operations
- [ ] Add inline results display (tables, charts, formatted text)

**AI Tools (Backend):**
- [ ] Build read-only tools (strategy status, positions, metrics)
- [ ] Implement tool execution layer (tool → Trading System → response)
- [ ] Add write tools with validation and confirmation flow
- [ ] Build analysis tools (backtest, drawdown, pattern matching)
- [ ] Create explain_trade tool (full SMC context retrieval)
- [ ] Implement query_performance tool (aggregations and analytics)

**Intelligence & Context:**
- [ ] Implement conversation context management (last 5 interactions only)
- [ ] Build vector embeddings for trade decisions (semantic search)
- [ ] Implement "find similar trades" functionality
- [ ] Create system prompts (emphasize explanation, not trading)
- [ ] Add intent detection (quick action vs. AI query)

**Safety & Compliance:**
- [ ] Add rate limiting and usage tracking
- [ ] Create audit log for copilot actions (separate from trading logs)
- [ ] Build confirmation modals for all write operations
- [ ] Implement tool execution visualization
- [ ] Add error handling for LLM failures
- [ ] Implement graceful degradation (palette still works if AI down)

**Integration:**
- [ ] Wire palette to all keyboard shortcuts (⌘+K, ⌘+S, ⌘+P, ⌘+T, etc.)
- [ ] Build "Explain this trade" link on log entries → opens palette
- [ ] Test all tools end-to-end
- [ ] Optimize palette performance (sub-50ms quick actions)

### Phase 10: Backtesting Engine
- [ ] Design backtesting architecture
- [ ] Implement bar replay engine
- [ ] Create fill simulation models
- [ ] Build slippage estimation system
- [ ] Implement commission calculations
- [ ] Create backtest session management
- [ ] Build parameter sweep framework
- [ ] Implement walk-forward validation
- [ ] Create out-of-sample testing
- [ ] Build performance metrics calculation
- [ ] Implement equity curve visualization
- [ ] Create trade-by-trade analysis
- [ ] Build backtest report generator
- [ ] Add backtest comparison tools

### Phase 11: Observability & Explainability
- [ ] Design comprehensive logging schema
- [ ] Implement decision logging for all strategies
- [ ] Build rationale capture for every trade (SMC context)
- [ ] Create audit trail for all actions
- [ ] Implement performance monitoring
- [ ] Build alerting system for anomalies
- [ ] Create explainability dashboard
- [ ] Build trade replay with full decision context
- [ ] Implement drift detection (backtest vs live)
- [ ] Create incident tracking system
- [ ] Build compliance reporting
- [ ] Add "Explain any trade" feature (AI Copilot integration)

### Phase 12: User Experience & Polish
- [ ] Implement dark/light theme toggle
- [ ] Build responsive mobile view (read-only)
- [ ] Create onboarding flow for new users
- [ ] Build interactive tutorial/walkthrough
- [ ] Implement user preferences and settings
- [ ] Create notification system (email, in-app)
- [ ] Build export functionality (trades, reports)
- [ ] Implement data visualization improvements
- [ ] Add keyboard shortcut help overlay
- [ ] Create session recording/playback
- [ ] Build collaborative features (share configs)

### Phase 13: Testing & Quality Assurance
- [ ] Write unit tests for all agent logic
- [ ] Create integration tests for agent workflows
- [ ] Build end-to-end tests for trading flows
- [ ] Implement property-based testing for critical logic
- [ ] Create synthetic data generator for testing
- [ ] Build test harness for strategy validation
- [ ] Implement load testing for real-time performance
- [ ] Create chaos testing for error scenarios
- [ ] Build regression test suite
- [ ] Implement continuous testing in CI/CD

### Phase 14: Security & Compliance
- [ ] Conduct security audit of authentication
- [ ] Implement API rate limiting
- [ ] Build DDoS protection
- [ ] Create data encryption at rest and in transit
- [ ] Implement secure secrets management
- [ ] Build audit logging for compliance
- [ ] Create data retention policies
- [ ] Implement GDPR compliance features
- [ ] Build user data export/deletion
- [ ] Create terms of service and privacy policy
- [ ] Implement disclaimer and risk warnings
- [ ] **Document algorithmic trading classification for regulators**
- [ ] **Build complete audit trail: algorithm → decision → execution**
- [ ] **Ensure AI Copilot logs clearly separate from trading decisions**
- [ ] **Prepare regulatory disclosures (automated trading system)**

### Phase 15: Go-Live Preparation
- [ ] Setup production infrastructure
- [ ] Configure production Supabase project
- [ ] Implement production monitoring (Sentry, etc.)
- [ ] Create runbooks for common issues
- [ ] Build admin dashboard for operations
- [ ] Implement feature flags
- [ ] Create deployment pipeline
- [ ] Setup automated backups
- [ ] Build disaster recovery plan
- [ ] Conduct load testing at scale
- [ ] Create user documentation
- [ ] Build FAQ and knowledge base

### Phase 16: Beta Launch
- [ ] Invite waitlist users to beta
- [ ] Implement feedback collection system
- [ ] Create beta user support channel
- [ ] Monitor system performance daily
- [ ] Implement rapid bug fix process
- [ ] Collect user testimonials
- [ ] Iterate on UX based on feedback
- [ ] Build case studies from early users
- [ ] Prepare marketing materials
- [ ] Create demo videos

### Phase 17: Public Launch
- [ ] Finalize pricing and billing (Stripe integration)
- [ ] Implement subscription management
- [ ] Create marketing website updates
- [ ] Launch social media campaigns
- [ ] Implement referral program
- [ ] Build affiliate system
- [ ] Create content marketing strategy
- [ ] Implement SEO optimization
- [ ] Setup customer support system
- [ ] Launch public documentation
- [ ] Create community (Discord, forum)

### Phase 18: Post-Launch Optimization
- [ ] Analyze user behavior and metrics
- [ ] Optimize database queries and performance
- [ ] Implement caching strategies
- [ ] Build A/B testing framework
- [ ] Create user cohort analysis
- [ ] Implement churn prevention system
- [ ] Build user success tracking
- [ ] Create usage analytics dashboard
- [ ] Implement cost optimization
- [ ] Scale infrastructure as needed

### Phase 19: Advanced Features (Future)
- [ ] Add more futures markets (commodities, crypto)
- [ ] Implement portfolio management across instruments
- [ ] Build machine learning signal augmentation
- [ ] Create social trading features
- [ ] Implement strategy marketplace
- [ ] Build mobile app (iOS, Android)
- [ ] Add voice commands/chat interface
- [ ] Implement automated reporting
- [ ] Build tax reporting and 1099 generation
- [ ] Create API for third-party integrations
- [ ] Implement institutional features (multi-user, teams)

---

## Success Metrics

### Phase 0-5 (Foundation)
- All core infrastructure deployed
- 100% uptime during development
- Database schema approved
- Strategy system tested with synthetic data
- SMC detectors validated against historical data

### Phase 6-12 (Beta)
- 50+ beta users actively trading
- 95%+ system uptime
- <100ms average response time
- Zero critical bugs in production
- Average session length >30 minutes

### Phase 13-17 (Launch)
- 500+ paying users in first quarter
- $50k+ MRR (Monthly Recurring Revenue)
- 90%+ user satisfaction score
- 80%+ retention rate (month-to-month)
- 10+ user testimonials/case studies

### Phase 18-19 (Scale)
- 5,000+ active users
- $500k+ MRR
- Profitable unit economics
- <2% churn rate
- Industry recognition (press, awards)

---

## Risk Mitigation

### Technical Risks
- **Market data reliability**: Use multiple providers with fallback
- **Broker API downtime**: Implement circuit breakers and alerts
- **Database performance**: Regular optimization and scaling plan
- **Real-time latency**: Edge computing and caching strategies
- **Algorithm bugs**: Extensive backtesting, paper trading phase, kill switches

### Business Risks
- **User acquisition cost**: Focus on organic growth and referrals
- **Regulatory compliance**: Legal review of all trading features
- **Competition**: Differentiate on transparency and AI Copilot UX
- **Market conditions**: Diversify across multiple instruments

### Regulatory Risks
- **Algorithmic trading registration**: Comply with automated trading requirements per jurisdiction
- **AI classification**: Clear documentation that AI is interface layer, not decision layer
- **Audit requirements**: Complete logs of algorithm logic and trade decisions
- **Liability**: Terms of service clarify user responsibility for algorithm configuration
- **Advantage**: Algorithmic trading is well-understood by regulators (vs. "AI trading")

### Operational Risks
- **Scaling challenges**: Modular architecture for horizontal scaling
- **Support burden**: Comprehensive docs and self-service tools
- **Security incidents**: Regular audits and bug bounty program
- **Data loss**: Automated backups and disaster recovery testing

---

## Next Immediate Actions

1. ✅ **Complete Phase 0** - Finalize product roadmap (this document)
2. **Define API contracts** - Document all API endpoints and data models
   - Trading System API (internal)
   - AI Copilot API (`/api/copilot`)
   - WebSocket protocol for real-time updates
3. **Setup Supabase project** - Create staging and production environments
4. **Design database schema** - Detail all tables, relationships, and indexes
   - Focus on `strategies`, `strategy_instances`, `trades`, `decision_logs`
5. **Implement authentication** - Get users logging in and out
6. **Build market data pipeline** - Start ingesting real OHLCV data
7. **Prototype SMC detectors** - Build and test BoS/CHoCH detection with historical data

---

*Last Updated: October 5, 2025*
*Owner: @daviddoswell*
*Status: Phase 0 - Foundation (95% complete)*
*Product Classification: Rule-Based Algorithmic Trading with AI Copilot Interface*

