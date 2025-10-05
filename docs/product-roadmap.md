# Standard Agents Product Roadmap

## Vision

Standard Agents is an AI-powered futures trading platform that brings institutional-grade strategy automation to active traders. We bridge the gap between manual trading (time-consuming, emotional) and black-box algorithms (unexplainable, risky) by offering automated execution with complete transparency and strict risk controls.

### Core Principles
- **Structure over indicators**: Trade market structure, not lagging signals
- **Multi-timeframe confluence**: HTF defines context/bias; LTF times entries
- **Institutional perspective**: Focus on liquidity, zones, and displacement
- **Confirmation discipline**: BoS/CHoCH triggers at appropriate TF; avoid premature entries
- **Risk first**: Stops at logical structure; position size by distance/ATR; rule-based drawdown caps

### Target Market
Active futures traders (ES, NQ, CL, GC) trading on 5m to daily timeframes who want to:
- Automate proven strategies while maintaining control
- Scale their trading without scaling their screen time
- Enforce discipline through code
- Backtest strategies with confidence
- Start with paper trading and graduate to live execution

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

#### Agents Strip
- Horizontal scrollable cards showing all active agents
- Each card displays: name, status (idle/scanning/trading), strategy type, P&L, trade count
- Real-time status indicators (green dot = trading, yellow = scanning, gray = idle)
- Risk/reward ratio and tick value per agent

#### Trade Log Panel
- Chronological list of all agent actions with timestamps
- Two-line format: action + rationale
- Example: "agent-3 BUY 2 ESZ4 @ 5024.50" → "Bullish bias, pullback to OB, CHoCH up confirmation, 0.5% risk"
- Auto-scroll with pause-on-hover
- Filter by agent, symbol, or action type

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

#### Keyboard Shortcuts
- `⌘+A` Agent management
- `⌘+P` Profit/loss details
- `⌘+M` Markets overview
- `⌘+H` Help documentation
- `⌘+E` Edit configuration
- `⌘+S` Start/stop trading
- `⌘+R` Reset session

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

### Data Architecture

#### Core Tables (Supabase)
- `users` - User accounts and profiles
- `agents` - Agent configurations and state
- `strategies` - Strategy definitions and parameters
- `sessions` - Trading session metadata
- `trades` - Historical trade records
- `positions` - Current and closed positions
- `zones` - Order blocks and liquidity zones
- `market_data` - OHLCV bars (5m, 15m, 1H, 4H, D)
- `risk_policies` - Risk management rules per user/agent
- `events` - Economic calendar and news events
- `logs` - Detailed decision logs for explainability

#### External Services
- **Market Data Provider**: TBD (Polygon.io, IEX Cloud, or direct exchange feeds)
- **Broker Integration**: TBD (Interactive Brokers, TradeStation, NinjaTrader)
- **Economic Calendar**: TBD (Trading Economics API or similar)

### Agent Runtime
- **Execution Model**: Event-driven, bar-based (non-HFT)
- **Orchestration**: Supabase Edge Functions triggered on bar close
- **State Management**: PostgreSQL + in-memory cache
- **Concurrency**: One orchestrator per timeframe; agents run sequentially per instrument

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

### 🚧 In Progress
- Product roadmap definition (this document)

### ❌ Not Started
- Backend infrastructure (Supabase setup)
- Real market data integration
- Agent implementation
- Broker connections
- Trading execution logic
- Risk management system
- User authentication
- Database schema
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
- [ ] Create product roadmap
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

### Phase 3: SMC Detection & Analysis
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

### Phase 4: Agent Core Implementation
- [ ] Design agent state machine and lifecycle
- [ ] Implement Agent base class/interface
- [ ] Build BiasAgent (D/4H timeframe analysis)
- [ ] Build SetupAgent (1H/15m opportunity detection)
- [ ] Build TriggerAgent (15m/5m entry confirmation)
- [ ] Build ExecutionAgent (order placement and management)
- [ ] Build RiskAgent (policy enforcement)
- [ ] Implement Orchestrator (agent coordination)
- [ ] Create agent configuration system
- [ ] Build agent state persistence
- [ ] Implement agent communication protocol
- [ ] Add comprehensive agent logging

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
- [ ] Build agents strip with live data
- [ ] Implement real-time trade log
- [ ] Connect HTF panel to live market structure
- [ ] Build live risk budget tracking
- [ ] Implement active zones display with real data
- [ ] Create live session metrics
- [ ] Build active positions table with real data
- [ ] Implement status bar with connection monitoring
- [ ] Add error handling and reconnection logic
- [ ] Implement keyboard shortcuts functionality
- [ ] Build agent control panel (start/stop/configure)
- [ ] Create markets overview page
- [ ] Build help/documentation modal

### Phase 9: Backtesting Engine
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

### Phase 10: Observability & Explainability
- [ ] Design comprehensive logging schema
- [ ] Implement decision logging for all agents
- [ ] Build rationale capture for every trade
- [ ] Create audit trail for all actions
- [ ] Implement performance monitoring
- [ ] Build alerting system for anomalies
- [ ] Create explainability dashboard
- [ ] Build trade replay with decision context
- [ ] Implement drift detection (backtest vs live)
- [ ] Create incident tracking system
- [ ] Build compliance reporting

### Phase 11: User Experience & Polish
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

### Phase 12: Testing & Quality Assurance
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

### Phase 13: Security & Compliance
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

### Phase 14: Go-Live Preparation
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

### Phase 15: Beta Launch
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

### Phase 16: Public Launch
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

### Phase 17: Post-Launch Optimization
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

### Phase 18: Advanced Features (Future)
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
- Agent framework tested with synthetic data

### Phase 6-11 (Beta)
- 50+ beta users actively trading
- 95%+ system uptime
- <100ms average response time
- Zero critical bugs in production
- Average session length >30 minutes

### Phase 12-16 (Launch)
- 500+ paying users in first quarter
- $50k+ MRR (Monthly Recurring Revenue)
- 90%+ user satisfaction score
- 80%+ retention rate (month-to-month)
- 10+ user testimonials/case studies

### Phase 17-18 (Scale)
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

### Business Risks
- **User acquisition cost**: Focus on organic growth and referrals
- **Regulatory compliance**: Legal review of all trading features
- **Competition**: Differentiate on transparency and UX
- **Market conditions**: Diversify across multiple instruments

### Operational Risks
- **Scaling challenges**: Modular architecture for horizontal scaling
- **Support burden**: Comprehensive docs and self-service tools
- **Security incidents**: Regular audits and bug bounty program
- **Data loss**: Automated backups and disaster recovery testing

---

## Next Immediate Actions

1. **Complete Phase 0** - Finalize product roadmap (this document)
2. **Define API contracts** - Document all API endpoints and data models
3. **Setup Supabase project** - Create staging and production environments
4. **Design database schema** - Detail all tables, relationships, and indexes
5. **Implement authentication** - Get users logging in and out
6. **Build market data pipeline** - Start ingesting real OHLCV data

---

*Last Updated: October 2025*
*Owner: @daviddoswell*
*Status: Planning Phase*

