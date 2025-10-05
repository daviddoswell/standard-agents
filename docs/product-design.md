# Standard Agents Product Design

## Core Concepts

### The Product in One Sentence
Algorithmic trading strategies run autonomously; the AI Copilot helps users understand and control them through natural language.

### Strategy Naming Convention

**Greek Letter System** - Consistent identifiers across the entire application stack.

| Display Name | ID (lowercase) | Strategy Type |
|--------------|----------------|---------------|
| **Alpha** | `alpha` | Liquidity Provision |
| **Beta** | `beta` | Order Flow Momentum (VWAP/POV) |
| **Gamma** | `gamma` | Mean Reversion |
| **Delta** | `delta` | Breakout (Volatility Regime) |
| **Epsilon** | `epsilon` | News Fade |
| **Zeta** | `zeta` | Session Open Range |
| **Eta** | `eta` | Imbalance Fill (FVG) |
| **Theta** | `theta` | Liquidity Sweep |

**Rationale:**
- Unique and memorable
- Professional (finance industry convention)
- Easy to reference programmatically
- Consistent across UI, logs, API, database
- Expandable (more Greek letters available)
- No confusion with strategy types (which describe methodology)

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│  Strategies (Autonomous Workers)                        │
│  • Analyze market data continuously                     │
│  • Execute trades based on pre-programmed rules         │
│  • Run independently of user presence                   │
│  • Never wait for user input to trade                   │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  Terminal (Live Dashboard)                              │
│  • Real-time strategy status and P&L                    │
│  • Live trade log (updates every second)                │
│  • Market structure and risk metrics                    │
│  • Passive observation interface                        │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  User (Observer/Manager)                                │
│  • Watches strategies work                              │
│  • Questions when curious                               │
│  • Adjusts when concerned                               │
│  • Intervenes when necessary                            │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│  Command Palette / AI Copilot (Management Tool)         │
│  • Explains past decisions                              │
│  • Proposes configuration changes                       │
│  • Executes control commands                            │
│  • Opens on-demand (⌘+K)                                │
└─────────────────────────────────────────────────────────┘
```

---

## Mental Model

### Strategies = Employees
- Work continuously without supervision
- Follow their job description (strategy rules)
- Make decisions based on their expertise (algorithms)
- Report their activities (trade log)

### Terminal = Security Cameras
- Shows what's happening right now
- Always recording, always watching
- Doesn't influence what happens
- User checks when curious

### AI Copilot = HR/Management
- Explains why employees did what they did
- Adjusts employee parameters (risk, sensitivity)
- Can pause or terminate employees
- Only intervenes when asked

---

## Reference Scenario: Morning Session Check-In

### Initial State

**User arrives at terminal at 9:45 AM EST**

What they see:
- **Strategy Strip**: 4 strategy cards showing live P&L (updating every second)
  - `Alpha` (Liquidity Provision): +$127.50 (5 trades)
  - `Beta` (Order Flow Momentum): +$243.80 (11 trades) ← Notably more active
  - `Gamma` (Mean Reversion): +$85.20 (6 trades)
  - `Delta` (Breakout): +$42.00 (7 trades)

- **Trade Log**: Real-time feed scrolling
  ```
  9:44:52  Beta   BUY 2 NQZ4 @ 5006.63
  9:43:15  Alpha  SELL 1 ESZ4 @ 5024.25
  9:41:38  Gamma  BUY 1 CLF5 @ 71.32
  ```

- **Right Panels**:
  - HTF Bias: Bullish
  - Risk Budget: 0.43% used / 2.00% daily limit
  - Active Zones: 2 demand OBs, 1 supply OB
  - Open Positions: 3 (NQZ4 long x2, ESZ4 flat, CLF5 long x1)

**What's happening:** Strategies analyzed market structure overnight, identified setups during pre-market (8:30-9:30 AM), and are now executing trades autonomously. User arrived mid-session to autonomous execution already in progress.

---

### User Journey

#### 1. Observation & Curiosity

**User notices:** `Beta` has 11 trades while others have 5-7.

**User thinks:** "Why is Beta so active today?"

**User action:** Press `⌘ + K`

---

#### 2. Query

**Command palette opens** (centered overlay, dark backdrop)

**User types:**
```
why is Beta taking so many trades today
```

**Frontend detects:** Natural language query (needs AI interpretation)

**What happens next (200-800ms):**

1. Query sent to `/api/copilot`
2. Backend fetches context:
   - Strategy config (`Beta` = Order Flow Momentum / VWAP-POV deviation strategy)
   - Today's trades (11 total, 8 wins, 3 losses)
   - Current market conditions (ES volume +40% above average, NFP data released at 8:30 AM)
3. Claude receives: query + context + tools
4. Claude calls tools:
   ```typescript
   get_strategy_config("beta")
   get_trades_today("beta")
   get_market_conditions()
   ```
5. Claude synthesizes explanation

**Meanwhile:** Strategies continue analyzing and trading. The palette query doesn't pause execution.

---

#### 3. Explanation

**Palette displays structured response:**

```
┌─────────────────────────────────────────────────────────────┐
│ Beta (Order Flow Momentum) is more active because:         │
│                                                             │
│ • Strategy triggers on VWAP/POV divergence                 │
│ • ES volume is 40% above average today (NFP data released) │
│ • All 11 trades met entry criteria:                        │
│   - VWAP deviation >0.3%                                    │
│   - Confirmation bar close in direction                     │
│ • Performance: 8/11 profitable (73% win rate, avg 1.2R)    │
│                                                             │
│ Current state: Scanning (no active position)               │
│ Next evaluation: 15s (on next 5m bar close)                │
│                                                             │
│ [View full trade history] [Adjust sensitivity]             │
└─────────────────────────────────────────────────────────────┘
```

**User now understands:**
- High trade frequency is expected given market conditions
- Strategy is performing well (73% win rate)
- Strategy continues to operate normally

---

#### 4. Decision Point

User has several options:

**Option A: Do Nothing (Default)**
- Close palette (Esc or click outside)
- Let strategy continue with current configuration
- Keep watching terminal

**Option B: Adjust Configuration**
- Click "Adjust sensitivity" button
- Or type new query: `reduce Beta position size during high volume`
- AI proposes changes:
  ```
  Proposed configuration changes for Beta:
  • Base position size: 2 contracts → 1 contract
  • VWAP deviation threshold: 0.3% → 0.4%
  • Effect: ~50% fewer entries, lower risk per trade
  
  [Preview backtest] [Apply] [Cancel]
  ```
- User reviews and confirms
- Strategy continues with new parameters

**Option C: Intervene/Stop**
- Type: `stop Beta`
- AI shows impact:
  ```
  Stopping Beta (Order Flow Momentum)
  
  Current positions: None
  Pending orders: None
  Effect: Strategy will halt after current bar analysis completes
  
  [Confirm stop] [Cancel]
  ```
- User confirms
- Strategy halts gracefully

**Option D: Deeper Analysis**
- Click "View full trade history"
- Or ask follow-up: `show me the 3 losing trades from Beta`
- AI provides detailed breakdown

---

## Key Principles

### 1. Strategies Are Autonomous

**What this means:**
- Strategies don't wait for user approval to trade
- They execute based on pre-programmed rules
- They run 24/5 (or during configured session hours)
- User presence is optional

**What this is NOT:**
- ❌ "AI agent that asks permission before trading"
- ❌ "Copilot that decides when to execute"
- ❌ "System that waits for user commands"

**What this IS:**
- ✅ "Algorithmic trading system with autonomous execution"
- ✅ "Rules-based strategies that run independently"
- ✅ "Automated execution with oversight capability"

### 2. Terminal Shows Real-Time State

**What terminal displays:**
- Current P&L (updates every second)
- Live trade feed (as trades occur)
- Strategy status (scanning, trading, idle)
- Market structure (current bias, zones, ATR)
- Risk metrics (budget used, positions, drawdown)

**What terminal does NOT do:**
- ❌ Require user interaction to function
- ❌ Pause strategies while user is viewing
- ❌ Send notifications/alerts by default

**Terminal is passive observation:** You watch what's happening, you don't control it from here (use command palette for control).

### 3. AI Copilot Is Retrospective & Reactive

**Copilot explains PAST decisions:**
- "Why did Gamma take that trade at 1:29?"
- "What caused the drawdown yesterday?"
- "Which strategy performed best this week?"

**Copilot does NOT:**
- ❌ Make trading decisions
- ❌ Predict future trades
- ❌ Recommend entries/exits in real-time
- ❌ Override strategy logic autonomously

**Copilot executes USER commands:**
- "Stop all strategies" → User confirms → Strategies halt
- "Reduce risk to 0.25%" → User confirms → Config updates
- "Show similar trades" → Retrieves and displays

**Copilot interaction is stateless:**
- Each query is independent
- No ongoing conversation required
- Not a chatbot with memory
- More like: command line + natural language

### 4. User Is Observer & Manager

**User's primary mode: Observation**
- Watch strategies execute
- Monitor P&L and positions
- Check risk metrics
- Occasional curiosity ("why did...")

**User's secondary mode: Management**
- Adjust configuration ("reduce risk...")
- Emergency intervention ("stop all strategies")
- Performance analysis ("show win rate")
- Configuration tuning ("increase sensitivity")

**User does NOT:**
- ❌ Tell strategies when to trade
- ❌ Approve individual trade decisions
- ❌ Manage order placement directly
- ❌ Interact with strategies continuously

---

## UX Patterns

### Pattern 1: Passive Monitoring

**Frequency:** Always (terminal is always open when trading)

**User flow:**
1. Open terminal
2. See strategies running
3. Watch P&L update
4. Occasionally check positions/zones
5. Do nothing (strategies handle trading)

**Interaction:** Zero clicks, zero commands

---

### Pattern 2: Curiosity Query

**Frequency:** A few times per session

**Trigger:** Something catches user's attention
- "Why is Beta so active?"
- "Why did Alpha exit that position?"
- "What's driving Gamma's P&L spike?"

**User flow:**
1. Press `⌘ + K`
2. Type natural language question
3. Read AI explanation
4. Close palette
5. Continue observing

**Result:** User understands what happened, no action taken

---

### Pattern 3: Configuration Adjustment

**Frequency:** Once per day or less

**Trigger:** User wants to change strategy behavior
- "Market conditions changed, reduce risk"
- "Strategy underperforming, adjust parameters"
- "Increase size for profitable strategy"

**User flow:**
1. Press `⌘ + K` (or `⌘ + E` for config context)
2. Type natural language command
   - "Make my risk more conservative"
   - "Reduce Beta position size by 50%"
   - "Increase Gamma sensitivity to 0.2%"
3. AI proposes specific changes
4. User reviews preview/impact
5. User confirms or cancels
6. If confirmed: Strategy continues with new config

**Result:** Strategy behavior modified, continues autonomously

---

### Pattern 4: Emergency Intervention

**Frequency:** Rare (maybe once per week or month)

**Trigger:** Something concerning happens
- High drawdown
- Unexpected market event (news, outage)
- Strategy malfunction suspected

**User flow:**
1. Press `⌘ + K` (or `⌘ + A` for strategy control)
2. Type emergency command
   - "Stop all strategies"
   - "Close all positions"
   - "Pause trading for 1 hour"
3. AI shows impact (current positions, effect)
4. User confirms
5. System executes immediately
6. Strategies halt gracefully

**Result:** Trading stops, user investigates, restarts when ready

---

### Pattern 5: Performance Analysis

**Frequency:** Weekly or monthly

**Trigger:** User wants to evaluate strategy performance

**User flow:**
1. Press `⌘ + K` (or `⌘ + P` for performance context)
2. Type analysis query
   - "Show win rate for Beta this month"
   - "Compare Alpha and Gamma last week"
   - "Find Theta's best trades this quarter"
3. AI queries database, calculates metrics
4. Displays formatted results (tables, charts)
5. User can drill down or export

**Result:** User gains insights into historical performance

---

## Design Guidelines

### Command Palette Design

**Keyboard Shortcuts:**
- `⌘+K` - Open command palette (primary)
- `⌘+S` - Open palette filtered to "strategies"
- `⌘+P` - Open palette filtered to "performance"
- `⌘+T` - Start or stop all trading strategies
- `⌘+G` - Open glossary page
- `⌘+H` - Open palette with help context

**Appearance:**
- Centered overlay (max-width 600px)
- Dark backdrop (80% opacity)
- Rounded corners, subtle shadow
- Clean, terminal-like aesthetic

**Input field:**
- Large, focused immediately on open
- Placeholder: "Ask a question or enter a command..."
- Monospace font for consistency
- Auto-complete for known commands

**Response format:**
- Structured, not conversational
- Use formatting: bullets, tables, emphasis
- Action buttons at bottom when relevant
- "View more" links for detailed data

**Loading state:**
- Skeleton or spinner (200-800ms typical)
- Shows which tools are being called (transparency)
- Never blocks user (can close palette during load)

**Error handling:**
- Graceful degradation if AI fails
- Quick actions still work (direct API calls)
- Clear error messages with retry option

### Terminal Dashboard Design

**Strategy cards:**
- Horizontal scrollable strip
- Each card: 256px wide, ~120px tall
- Status dot (green=trading, yellow=scanning, gray=idle)
- Real-time P&L with color coding
- Trade count for the session
- Greek letter name (Alpha, Beta, etc.) and strategy type

**Example card:**
```
Alpha                        ●
Liquidity Provision
RR 1:2 • $50/tick
+$127.50  5 trades
```

**Trade log:**
- Reverse chronological (newest at top)
- Two-line format:
  - Line 1: timestamp, strategy name (Greek letter), action (BUY/SELL)
  - Line 2: rationale snippet (SMC context)
- Click any trade → opens palette with full explanation
- Auto-scroll with pause-on-hover
- Filter buttons (by strategy: Alpha, Beta, etc., by symbol)

**Example log entries:**
```
9:44:52  Beta   BUY 2 NQZ4 @ 5006.63
         Bullish bias, pullback to OB, CHoCH up confirmation, 0.5% risk

9:43:15  Alpha  SELL 1 ESZ4 @ 5024.25
         Supply zone retest, displacement down, 0.3% risk
```

**Right panels:**
- Stacked vertically
- Consistent card style
- Update in real-time (WebSocket)
- Minimal, data-dense
- Color coding for status (green/yellow/red)

---

## Navigation & Global UI

### Top Navigation Menu

**Design:**
- Centered navigation bar across all pages
- Clean, text-only design (no background boxes or borders)
- Theme toggle positioned in top-right corner
- Links: Home, Terminal, Documentation, Glossary, Subscription

**Styling:**
- Font: Monospace (matches terminal aesthetic)
- Text color: `neutral-700` (light mode), `neutral-300` (dark mode)
- Hover: Text darkens slightly, no background change
- No active/inactive states - navigation blends seamlessly with page

**Background Colors (App-Wide):**
- **Main background**: White (light mode), `neutral-900` (dark mode)
- **Terminal/Cards**: `neutral-50` (light mode), `neutral-950` (dark mode)
- **Result**: Clean separation - terminal windows appear as gray cards on white background

### Dark Mode

**Implementation:**
- Global theme toggle in navigation bar (sun/moon icon)
- Uses `next-themes` for theme management
- Persists across sessions (localStorage)
- System preference detection on first visit
- Smooth transitions between modes

**Icon Behavior:**
- Light mode: Shows sun icon ☀️
- Dark mode: Shows moon icon 🌙
- Icon represents current mode, not action

### Glossary Page

**Purpose:**
- Reference guide for trading terminology
- 40+ terms covering: Algorithmic Trading, SMC, Strategy Names, Risk Management, AI Copilot, Technical Terms

**Design:**
- Scrollable list (no scrollbar visible)
- Alphabetical order (A-Z)
- Simple term + definition format
- No category headers or visual groupings
- Accessible via ⌘+G from command palette

**Example entries:**
```
Alpha
Liquidity Provision strategy that captures spreads and provides market-making functionality.

ATR
Average True Range - measure of market volatility over a period, used for stop placement.
```

### Terminal Window Chrome

**Window controls:**
- Three dots in top-left (neutral color, non-functional decoration)
- Matches macOS window style
- No red/yellow/green colors

**Toolbar:**
- Green status dot + "$ Standard Agents"
- User + timestamp
- "⌘ + K Command Palette" hint
- Theme toggle (sun/moon icon)
- **No separator lines** - clean, minimal design

**Status bar:**
- Bottom of terminal
- Shows: Connection status, RPC latency, Exchange
- **No top border** - flows seamlessly with content

---

## Technical Considerations

### Real-Time Updates

**Strategy execution:**
- Runs in Supabase Edge Functions
- Triggered on bar close (5m, 15m, 1H, etc.)
- Writes trades to database immediately
- Publishes updates via Supabase Realtime

**Terminal updates:**
- WebSocket connection to Supabase
- Subscribes to: trades, positions, strategy_status
- Updates UI reactively (no polling)
- Handles reconnection gracefully

**AI Copilot:**
- HTTP request/response (not WebSocket)
- Streaming response for long explanations
- Separate from trading execution
- Can fail without affecting strategies

### State Management

**Strategies (server-side):**
- State stored in PostgreSQL
- Each strategy instance has: id (Greek letter), config, status, positions
- State survives restarts
- Audit log of all state changes

**Example database schema:**
```sql
CREATE TABLE strategy_instances (
  id VARCHAR(20) PRIMARY KEY,           -- 'alpha', 'beta', etc.
  name VARCHAR(50) NOT NULL,            -- 'Alpha', 'Beta', etc.
  type VARCHAR(100) NOT NULL,           -- 'Liquidity Provision', etc.
  config JSONB NOT NULL,
  status VARCHAR(20) NOT NULL,          -- 'idle', 'scanning', 'trading'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  strategy_id VARCHAR(20) REFERENCES strategy_instances(id),
  symbol VARCHAR(10) NOT NULL,
  side VARCHAR(10) NOT NULL,           -- 'BUY' or 'SELL'
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  timestamp TIMESTAMP NOT NULL,
  smc_context JSONB,                   -- HTF bias, setup type, trigger, etc.
  pnl DECIMAL(10,2)
);
```

**Terminal (client-side):**
- Minimal local state (UI only)
- Real data from WebSocket subscriptions
- Optimistic updates for user actions
- Fallback to polling if WebSocket fails

**Command Palette:**
- Ephemeral state (resets on close)
- No persistent conversation
- Context passed with each query (includes strategy names/IDs)
- Responses not cached (always fresh)

**Example API calls from palette:**
```typescript
// User: "why is Beta taking so many trades?"
POST /api/copilot
{
  query: "why is Beta taking so many trades?",
  context: {
    strategies: [{ id: "beta", name: "Beta", type: "Order Flow Momentum" }],
    recent_trades_count: { beta: 11, alpha: 5, gamma: 6 }
  }
}

// User: "stop Alpha"
POST /api/strategies/alpha/stop
{
  confirmed: true
}

// User: "show Gamma performance this week"
GET /api/strategies/gamma/performance?range=week
```

### Error Scenarios

**Strategy execution failure:**
- Strategy logs error, halts safely
- User notified via terminal (red status)
- Position management continues (stop-losses active)
- User can investigate via command palette

**AI Copilot failure:**
- Palette shows error, suggests retry
- Quick actions still work (no AI needed)
- Trading continues unaffected
- User can use manual controls

**Data connection failure:**
- Terminal shows disconnected state
- Strategies continue server-side
- Reconnect automatically
- Sync state on reconnection

---

## Success Metrics

### User Engagement

**Good indicators:**
- User opens terminal daily
- Average session length: 20-60 minutes
- Command palette used 3-10 times per session
- Zero emergency stops (strategies working as expected)

**Warning signs:**
- User constantly adjusting configuration (strategies unclear)
- Many emergency stops (strategies behaving unexpectedly)
- Low session length (not trusting autonomous execution)
- Not using command palette (not curious/engaged)

### Strategy Performance

**Good indicators:**
- Strategies execute consistently
- Hit rate matches backtest (low drift)
- User makes minor config adjustments
- Portfolio grows steadily

**Warning signs:**
- Frequent strategy stops by user
- Performance diverges from backtest
- User disables strategies permanently
- High churn in strategy selection

### AI Copilot Utility

**Good indicators:**
- Most queries answered successfully
- Users understand explanations
- Configuration changes result in expected behavior
- Users trust AI-proposed adjustments

**Warning signs:**
- AI misinterprets queries often
- Explanations don't match actual logic
- Proposed changes are wrong/dangerous
- Users ignore AI suggestions

---

## Future Enhancements

### Phase 1 (Current - In Progress)
- ✅ Navigation menu (Home, Terminal, Docs, Glossary, Subscription)
- ✅ Dark mode with theme persistence
- ✅ Glossary with 40+ trading terms
- ✅ Terminal dashboard mockup (Greek letter strategy names)
- ✅ Command palette UI with keyboard shortcuts
- ⏳ Autonomous strategy execution (backend)
- ⏳ Real-time WebSocket updates
- ⏳ AI Copilot integration
- ⏳ Basic explanation and control

### Phase 2 (6-12 months)
- Strategy performance comparison tools
- Advanced analytics (correlation, factor analysis)
- Strategy optimization suggestions
- Portfolio rebalancing recommendations

### Phase 3 (12-18 months)
- Custom strategy builder (no-code)
- Social features (share configs, leaderboards)
- Multi-account management
- Mobile app (read-only monitoring)

### Phase 4 (18-24 months)
- Strategy marketplace (buy/sell configs)
- Institutional features (teams, permissions)
- Advanced risk analytics
- Tax reporting and compliance tools

---

*Last Updated: October 5, 2025 (3:46 PM)*  
*Status: Phase 0 - Foundation (UI Implementation)*  
*Recent Updates: Navigation menu, dark mode, glossary page, color scheme finalization*  
*Next: Formalize this design in mockups and prototypes*

