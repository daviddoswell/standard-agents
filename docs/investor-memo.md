# Standard Agents: AI Copilot for Algorithmic Trading

### Trust code with money, talk to it like a colleague

**Problem**
Retail traders using Smart Money Concepts (SMC) face a critical gap: they understand the methodology but lack the engineering skills to implement it systematically. Manual execution introduces emotional bias, missed setups, and inconsistent risk management. Existing algo platforms require coding expertise or use black-box strategies traders don't understand or trust.

**Solution**
Standard Agents is rule-based algorithmic trading with an AI Copilot interface. Algorithms execute SMC strategies automatically. The AI Copilot makes complex trading logic accessible through natural language—no coding required.

**Architecture**

- **Algorithmic Trading System**: Pre-programmed rules implementing SMC methodology (liquidity provision, mean reversion, breakout detection). Algorithms analyze multi-timeframe structure (BoS/CHoCH detection, order block identification, liquidity mapping) and execute trades automatically on bar close.
- **Risk Engine**: Algorithmic enforcement of risk policies (per-trade risk %, daily drawdown limits, correlation caps, event blackouts). Kill switches and position limits prevent catastrophic loss.
- **AI Copilot Layer**: Claude-powered interface for natural language control ("make my risk more conservative"), trade explanation ("why did this setup trigger?"), and performance analysis. Translates user intent into validated configuration changes. **Never makes trade decisions**—only queries and controls the algorithmic system.

**Why This Works**
The AI doesn't trade—it makes algorithmic trading accessible. Users trust rule-based execution with their capital while gaining LLM usability. Fully backtestable, auditable, explainable.

**Regulatory Clarity**
This is **algorithmic/automated trading** (well-understood by regulators), not "AI trading" (regulatory gray area). The AI Copilot is purely a UI/explanation layer. Trading decisions are made by pre-programmed rules. Complete audit trail: algorithm → decision → execution.

**Market**
15M+ retail futures traders globally. SMC methodology has 5M+ YouTube followers. Target: intermediate traders ($10K-$500K accounts) executing 5-20 setups weekly who understand SMC but can't code.

**Business Model**
SaaS: $99-299/month tiers by strategy count and instrument access. Enterprise white-label for prop firms. Take rate on managed accounts (future).

**Traction Needed**
Beta with 50 SMC traders. Demonstrate: (1) strategy modules match manual backtest results, (2) copilot reduces configuration time 10x, (3) users trust deterministic execution over discretionary trading.

**Ask**
$2M seed for 18-month runway. Build regulatory-compliant execution, expand strategy library, scale AI copilot capabilities.