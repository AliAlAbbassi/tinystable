# Sovra Research - Complete Company Analysis

**Research Date:** October 24, 2025  
**Position:** Founding Full Stack Engineer  
**Location:** Beirut, Lebanon (Hybrid)

---

## Executive Summary

Sovra is an early-stage fintech startup building a **self-custody stablecoin savings platform** for emerging markets, with initial focus on MENA region. They're creating a mobile-first app where users save in USD (via USDC stablecoins) and earn ~5-6% APY through DeFi protocols like Aave, without banks or middlemen.

**Key Insight:** Sovra is addressing Lebanon's financial crisis (where banks froze deposits and currency lost 90%+ value) by giving people access to stable, yield-generating USD savings through blockchain technology.

---

## Company Overview

### **Mission**
"Build the future of savings in emerging markets. Empower people to hold and grow their wealth in stablecoins, and access yield—without banks, borders, or middlemen."

### **Product**
- **Mobile-first savings app** (iOS/Android)
- **Self-custody wallet** - users control their private keys
- **USDC stablecoin deposits** - pegged to USD
- **Automatic yield generation** - deposits supplied to DeFi protocols (Aave)
- **~5-6% APY** - significantly higher than traditional banks
- **Instant withdrawals** - no lock-up periods or penalties
- **Local on/off-ramps** - deposit/withdraw using local payment methods

### **Stage**
- In **closed beta** / pre-launch phase
- Building founding engineering team
- Actively hiring for technical roles
- Based in Beirut with global founder team

### **Contact**
- Email: ahmad@sovra.finance
- Website: sovra.finance
- Twitter: @sovra_finance
- Medium: medium.com/sovra

---

## Market Context

### **The Problem They're Solving**

**MENA Region Challenges:**
1. **Currency Instability**
   - Lebanon: Pound lost 90%+ value since 2019
   - Egypt, Turkey: 30%+ inflation rates
   - Argentina: 100%+ inflation (2024)

2. **Banking System Failure**
   - Lebanon 2019: Banks froze deposits, imposed capital controls
   - Depositors lost access to life savings overnight
   - Traditional banks offer <1% interest while inflation exceeds 30%

3. **Limited Access to USD**
   - 60% of MENA adults are unbanked or underbanked
   - Hard to hold stable currencies legally
   - Expensive remittance costs (9-12% in Lebanon vs 6.3% global average)

4. **Trust Breakdown**
   - People lost faith in banks after deposit freezes
   - Customers of Celsius, FTX lost billions (custodial platforms)
   - Need for self-custody solutions

### **Current Workarounds**
- Physical USD cash (hard to store, risky)
- Crypto P2P markets on Telegram (meeting strangers to trade USDT for cash)
- Informal money changers
- No yield on savings

---

## Market Size & Opportunity

### **Stablecoin Adoption Statistics**

**Global Growth:**
- Total stablecoin market cap: **$227+ billion** (Q1 2025)
- Annual transaction volume: **$27.6 trillion** (2024) - exceeds Visa + Mastercard combined
- Market expected to reach **$400 billion by end of 2025**
- Projected **$2.8 trillion by 2028** (Bernstein Research)

**MENA/Emerging Markets:**
- **Lebanon:** 10% crypto market growth amid economic collapse
- **Nigeria:** 11.9% of population (25.9M people) use stablecoins - #1 globally
- **Sub-Saharan Africa:** 9.3% adoption rate, leads world in stablecoin usage
- **Argentina:** Massive USDT adoption due to 143% inflation (2024)
- **Latin America:** Stablecoins represent 39% of crypto transactions (up 9% YoY)

**Usage Patterns:**
- Primary use: **Savings preservation** in unstable economies
- Secondary: Remittances, business payments, avoiding forex restrictions
- USDT/USDC dominate (90%+ market share)

### **Regulatory Momentum**
- **U.S.:** GENIUS Act & STABLE Act expected 2025
- **Europe:** MiCA regulations active (mid-2024)
- **Middle East:** USDT recognized by Abu Dhabi Global Market (2024)
- Growing institutional adoption (PayPal, Stripe, Visa, Mastercard)

---

## Technology Stack

### **Confirmed Technologies (from job description):**

**Frontend:**
- React / React Native (mobile-first)
- JavaScript / TypeScript
- Mobile optimization critical

**Backend:**
- Node.js
- REST or GraphQL APIs
- Databases: MySQL, Firebase, or MongoDB
- Cloud: AWS

**Blockchain:**
- Web3 concepts: wallets, stablecoins, smart contracts, DeFi
- Ethereum / L2 ecosystems: Arbitrum, Base, Optimism
- Aave protocol integration (confirmed in Medium articles)
- USDC stablecoin (Circle)

**Third-Party Integrations:**
- Wallet providers (MetaMask, WalletConnect)
- DeFi protocols (Aave for yield)
- Payment APIs (on/off-ramps)
- Local payment methods (region-specific)

### **Technical Architecture (Inferred):**
```
User (Mobile App)
    ↓
Self-Custody Wallet (user holds private keys)
    ↓
Smart Contract Layer (?)
    ↓
USDC → Aave Protocol (yield generation)
    ↓
On/Off-Ramp Partners (fiat <→ crypto)
```

**Key Technical Challenges:**
1. Self-custody UX (seed phrase management, recovery)
2. Gas fee abstraction (users shouldn't see blockchain complexity)
3. Real-time APY calculations
4. Secure key storage on mobile
5. Local payment integration (Lebanon, MENA)
6. Regulatory compliance (KYC/AML)
7. Multi-factor authentication
8. Blockchain transaction monitoring

---

## DeFi Integration - Aave Protocol

### **What is Aave?**
- Largest decentralized lending protocol
- **$40-62 billion TVL** (Total Value Locked)
- 66.7% market share of DeFi lending
- Deployed on: Ethereum, Arbitrum, Base, Polygon, Avalanche, Optimism

### **How Sovra Uses Aave:**

**Yield Generation Mechanism:**
1. User deposits USD → converted to USDC
2. Sovra supplies USDC to Aave lending pools
3. Borrowers pay interest to use that liquidity
4. Interest flows back to depositors as yield (~5-6% APY)
5. Over-collateralized system (borrowers post >100% collateral)

**Why Aave:**
- Battle-tested (operating since 2020, no major hacks)
- Transparent (all data on-chain, verifiable)
- Liquid ($62B+ TVL = easy deposits/withdrawals)
- Established security track record
- $382M safety module for insurance

**APY Mechanics:**
- Variable rates based on utilization
- Currently ~5-6% for USDC
- Updates in real-time
- Much higher than traditional banks (<1%)

### **Sovra's Value Proposition vs Direct Aave:**
- **Simplified UX** - users don't need to understand DeFi
- **Fiat on-ramps** - deposit local currency, not just crypto
- **Mobile-first** - no MetaMask browser extension needed
- **Self-custody abstracted** - secure but user-friendly
- **Local payment methods** - bank transfers, cards (region-specific)

---

## Competitive Landscape

### **Similar Products:**

**Global Stablecoin Savings:**
- **Stable Finance** - Acquired by Aave Labs (Oct 2024) for simplified stablecoin savings
- **Sinbad** (Middle East focus) - Self-custody wallet, stablecoin-powered
- **Ethena (USDe)** - Synthetic stablecoin with yield ($5.65B market cap)

**Regional Fintech:**
- **Purpl** (Lebanon) - Remittance platform, 3% fees vs 9-12% traditional
- **Yellow Card** (Africa) - Crypto exchange, 20 countries
- **BuyBitcoinLeb** (Lebanon) - OTC crypto trading

**DeFi Savings Platforms:**
- Various "savings accounts" built on Aave/Compound
- White-label stablecoin solutions
- Enterprise stablecoin infrastructure (BVNK, M0, Coinflow)

### **Sovra's Differentiation:**
1. **MENA-first focus** - understands local pain points
2. **Self-custody + simple UX** - best of both worlds
3. **Mobile-native** - not web-first then mobile
4. **Local on-ramps** - integrates with regional payment systems
5. **Lebanese founder** - understands the crisis firsthand
6. **Educational approach** - teaching users about financial sovereignty

### **Potential Threats:**
- Large fintech incumbents (Stripe, PayPal) launching stablecoin products
- Traditional banks adopting blockchain technology
- Regulatory crackdowns on DeFi/stablecoins
- Aave protocol risks (smart contract vulnerabilities)
- Stablecoin de-pegging risks (though USDC is highly regulated)

---

## Team & Culture (Inferred)

### **Founder Background:**
- Email contact: **Ahmad** (ahmad@sovra.finance)
- Likely Lebanese (company focused on Lebanon, hiring in Beirut)
- Understands financial crisis firsthand
- Technical background (based on product sophistication)

### **Current Stage:**
- Building **founding team**
- Hands-on, startup culture
- "Lean, fast-moving environment"
- Early product discussions → engineers influence direction

### **What They Value:**
- **Proactive, resourceful** - startup mindset
- **Fast learners** - crypto/Web3 experience nice-to-have, not required
- **Product thinking** - participate in technical decisions
- **Performance optimization** - mobile-first, handling scale
- **Security consciousness** - handling user funds

### **Compensation:**
- "Competitive compensation"
- Likely includes equity (founding engineer role)
- "Ownership opportunities in high-growth startup"

---

## Product Strategy

### **Phase 1 (Current - Beta):**
- Core savings product
- Self-custody wallet
- USDC deposits via Aave
- Basic on/off-ramps
- Mobile app (iOS/Android)

### **Phase 2 (Near-term):**
- Multi-chain support (lower gas fees)
- Additional DeFi protocols (diversification)
- Enhanced on-ramp partnerships
- Expanded payment methods
- Wider MENA launch

### **Phase 3 (Future - from blog posts):**
- Additional stablecoins
- More yield strategies
- P2P payments
- Merchant integrations
- Regional expansion beyond MENA

### **Design Philosophy (from Medium):**
- "Abstract away complexity"
- "Make advanced financial technology accessible"
- "No banks, borders, or middlemen"
- "Your money, your control"
- Focus on **financial sovereignty**

---

## Key Blog Insights

### **From Banks to DeFi (Medium article):**
- Average deposit rates in MENA: <2%
- Inflation rates: 30%+ (Egypt, Turkey, Lebanon)
- Banks keep 9%+ spread (lend at 10%, pay depositors 1%)
- DeFi eliminates middleman → higher yields to savers
- Aave: $75B+ TVL, transparent, verifiable
- "Real yield from real borrowers, not promises"

### **Who Really Owns Your Money? (Medium article):**
- Lebanon 2019: Banks froze accounts overnight
- Current haircut: 85% (depositors lost most savings)
- Celsius, FTX: Billions lost in custodial platforms
- Nigeria 2023: Government swapped banknotes, imposed limits
- Self-custody = only solution
- "When you hand over control, you're betting custodian does right thing"

### **Self-Custody Improvements:**
- Multi-party wallets
- Biometric logins
- Recovery options
- No longer scary/technical
- "Not the all-or-nothing gamble it used to be"

---

## Interview Preparation

### **Questions to Ask:**

**Product & Vision:**
1. What's the timeline for public launch from beta?
2. Which MENA countries are you targeting first after Lebanon?
3. How do you plan to handle regulatory compliance across different regions?
4. What's the product roadmap for next 6-12 months?

**Technical:**
1. Which L2 chains are you prioritizing? (Arbitrum, Base, Optimism?)
2. How are you handling gas fee abstraction for users?
3. What's the security architecture for key management?
4. How do you plan to scale the backend as user base grows?
5. Are you building your own smart contracts or purely integrating with Aave?

**Team & Role:**
1. What does the current engineering team look like?
2. Who would I be working most closely with?
3. How do you split responsibilities between technical lead and founding engineers?
4. What's the decision-making process for technical architecture?

**Business:**
1. What's your go-to-market strategy?
2. How do you plan to acquire users in MENA?
3. What are the main regulatory hurdles you're navigating?
4. Funding stage / runway?

### **Your Value Propositions:**

**From Anghami Experience:**
1. Built systems serving **30M+ users** in MENA
2. Reduced infrastructure costs **75%** through rewrites
3. Experience with **Arabic/English** localization
4. Understand MENA market dynamics
5. Mobile-first development expertise
6. Scaled backend systems (podcast ingestion, search, recommendations)

**Technical Depth:**
- Full-stack: Go, Python, TypeScript, React
- Systems optimization (GPU acceleration, Apache Spark migrations)
- AWS infrastructure experience
- Event-driven architectures, microservices
- Can learn quickly (Rust, Scala, multiple frameworks)

**Startup Fit:**
- Proactive: Built side projects (Orbit AI agent)
- Resourceful: Navigating job search across multiple countries
- Fast learner: Picked up new tech stacks rapidly
- Product thinking: "tinystable" approach shows understanding of MVPs

**MENA Context:**
- Lebanese, understand the financial crisis personally
- Speak Arabic
- Understand why self-custody matters in this region
- Network in Lebanese tech ecosystem

### **Potential Concerns to Address:**

**Limited Web3 Experience:**
- Frame as: "Exactly why I'm building tinystable - to deeply understand the space"
- Emphasize: Learning speed, systems thinking
- Point to: Anghami scale shows you can handle complex distributed systems

**Short Tenure at Anghami:**
- Terminated in October 2025
- Frame as: "Looking for founding engineer opportunity to build from scratch"
- Emphasize: What you built there (cost reduction, scale)

**Job Search Timeline:**
- Show commitment: Built project specifically for this role
- Explain: Exploring immigration options (Canada, US) but excited about Beirut opportunity

---

## Red Flags to Watch For

### **Company:**
- Vague answers about funding/runway
- No clear regulatory strategy
- Overemphasis on token launch (not mentioned in materials - good sign)
- Unrealistic timelines
- No security audit plans

### **Role:**
- Sole engineer with no technical leadership
- Unclear responsibilities
- Vague equity terms
- "Move fast" without security considerations
- No product-market fit validation

---

## Market Risks

### **Regulatory:**
- Stablecoin legislation uncertain
- DeFi regulations evolving
- KYC/AML requirements vary by country
- Banking licenses may be required

### **Technical:**
- Aave smart contract risks (though well-audited)
- USDC de-pegging risk (low but possible)
- Blockchain congestion → high gas fees
- Wallet security (user error, phishing)

### **Market:**
- Competing with cash (still king in Lebanon)
- Trust building (after FTX, Celsius)
- User education (DeFi is complex)
- Low crypto literacy in target market

### **Business:**
- Customer acquisition cost in cash-based economy
- Chicken-and-egg (need users to get revenue)
- Monetization strategy unclear (no fees mentioned)
- Larger players entering market (Stripe, PayPal)

---

## Why This Opportunity is Strong

### **Timing:**
1. **Stablecoin momentum** - regulatory clarity coming, institutional adoption accelerating
2. **MENA pain point is acute** - Lebanon crisis creates urgent need
3. **DeFi maturity** - Aave proven, stable, secure ($62B TVL)
4. **Mobile-first advantage** - most MENA users are mobile-native
5. **Founding role** - high impact, equity upside

### **Product-Market Fit Signals:**
- Real problem (Lebanon bank crisis)
- Existing workarounds are painful (Telegram P2P trading)
- Target users already using stablecoins (USDT widespread)
- Higher yield than alternatives (6% vs <1% banks)
- Self-custody demand proven (after custodial failures)

### **Technical Interest:**
- Real-world impact (help people protect savings)
- Full-stack ownership
- Cutting-edge tech (DeFi, blockchain, mobile)
- Scaling challenges (MENA is huge market)
- Learn Web3/blockchain deeply

---

## Comparable Companies & Outcomes

### **Success Stories:**
- **Aave** - $62B TVL, DeFi leader
- **Circle (USDC)** - Filing for IPO, $60B+ stablecoin market cap
- **Stripe** - Acquired Bridge for $1.1B (stablecoin platform)
- **Coinbase** - Built USDC empire, multi-billion dollar company

### **Cautionary Tales:**
- **Celsius** - Custodial lending, collapsed 2022
- **FTX** - Custodial exchange, fraud 2022
- **Terra/Luna (UST)** - Algorithmic stablecoin, collapsed 2022
- **Numerous DeFi exploits** - Security critical

**Key Lesson:** Self-custody + transparency + established protocols (like Aave) = safer model than custodial or experimental approaches.

---

## Additional Resources

### **Must Read Before Interview:**
1. All Sovra Medium articles
2. Aave documentation (basic supply/withdraw mechanics)
3. Lebanon financial crisis timeline (2019-present)
4. Stablecoin market reports (2024-2025)

### **Useful Links:**
- Sovra website: https://sovra.finance
- Sovra Twitter: https://x.com/sovra_finance
- Aave V3 Docs: https://docs.aave.com
- Lebanon crypto adoption: Search recent articles
- Stablecoin regulations: Follow MiCA, GENIUS Act progress

### **Communities to Follow:**
- r/DeFi (Reddit)
- Lebanese crypto Telegram groups
- Aave Discord
- Web3 builders on Twitter

---

## Your Pitch (Elevator Version)

"I'm building **tinystable** this week - a simplified implementation of your product. It's a React Native app where users deposit USDC, automatically earn Aave yields, with full self-custody. I wanted to deeply understand how stablecoin savings + DeFi integration works before this interview.

At Anghami, I built systems for 30M+ users across MENA and reduced infrastructure costs by 75%. I understand the Lebanese financial crisis firsthand - my family was affected by the bank freezes. 

I'm excited about Sovra because you're solving a real, urgent problem with the right tech stack. Self-custody + established DeFi protocols is the sustainable model after we saw Celsius and FTX collapse.

I'm a fast learner - I taught myself Solidity and built this in a week. I want to join as a founding engineer because I thrive in early-stage environments where I can influence architecture and help scale from 0 to millions of users."

---

## Final Notes

**This is a high-impact, high-risk opportunity:**
- ✅ Solving real problem
- ✅ Strong technical challenge
- ✅ Founding role upside
- ✅ Growing market (stablecoins)
- ⚠️ Early stage (no public launch yet)
- ⚠️ Regulatory uncertainty
- ⚠️ Competitive market

**Your advantage:**
- MENA market knowledge
- Scale experience (Anghami)
- Technical breadth (full-stack)
- Will have built relevant demo project
- Understand the problem personally (Lebanese)

**Go in with:**
- Curiosity about their vision
- Technical depth on your demo
- Questions about sustainability
- Excitement tempered with pragmatism

---

*Last Updated: October 24, 2025*