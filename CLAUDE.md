# CLAUDE.md - Raw Essentials Platform

## Project Overview

Raw Essentials is a blockchain-based B2B trade finance platform built on Avalanche Evergreen Subnet, targeting Dubai's supply chain market. The platform tokenizes physical gold and cash assets to create liquidity pools that finance trade deals across Food, Mining, and Vehicle verticals. It operates as a Platform-as-Financier model with full VARA regulatory compliance.

**Key metrics:** $16M pilot across 3 deals, <20 min financing approval, 6-8% APY for providers, 3-5% financing fee per trade.

## Architecture

The platform follows a 5-layer architecture:

1. **Users & Stakeholders** — Gold Providers, Cash Providers, Buyers (SME traders), Suppliers, Admins, Regulator Observers
2. **Web Portals** — Provider Portal, Trader Portal, Admin Console, Compliance Dashboard (Regulator Observer Portal)
3. **Application Services (Backend)** — IAM & Auth, KYC Service (Shufti Pro), Credit Scoring, AI Document Verification, Trade Management, Notifications
4. **Blockchain (Avalanche Evergreen Subnet)** — Private permissioned subnet with Snowman consensus, sub-2s finality, zero-gas for users. Smart contracts: AssetTokenFactory, GoldPool, EscrowVault, MilestonePayment, TradeNFT, InvoiceNFT, DIDVerifier, CreditScore, YieldDistributor
5. **External Integrations** — Shufti Pro (KYC), Chill Pay (fiat off-ramp), Open Finance Banking API, LBMA Price Feed (gold oracle), Custodians (Brinks/Loomis), GOAML (UAE FIU)

### Dual-Pool Design (Critical)

Gold Pool and Cash Pool are **completely independent** — gold and cash never mix. The Gold Pool (Day 1) protocol-mints CCT against locked gold collateral at 70% LTV. The Cash Pool (Phase 2) transfers CCT directly from deposits. Each pool has its own smart contract, LP token, yield engine, risk profile, and reserve fund.

### On-Chain vs Off-Chain Boundary

- **On-chain:** Token minting/burning, liquidity pool operations, escrow lock/release, milestone state transitions, DID verification, credit score storage, yield distribution, audit trail events, Proof of Reserves
- **Off-chain:** User registration, KYC documents, AI document verification, credit scoring calculation, banking integrations, notifications, reporting, GOAML reports

## Token System

| Token | Standard | Purpose |
|-------|----------|---------|
| TCT (Trade Collateral Token) | ERC-20 | 1 TCT = 1 troy oz gold at LBMA spot |
| CCT (Cash Collateral Token) | ERC-20 | 1 CCT = 1 USD, settlement currency |
| Gold-LP / Cash-LP | ERC-20 | Proportional pool share for providers |
| TradeNFT | ERC-721 | Soulbound per-trade immutable record |
| InvoiceNFT | ERC-721 | Verified trade documents linked to TradeNFT |

## Smart Contracts

All contracts use OpenZeppelin battle-tested standards with the "Simple & Safe" principle.

- `AssetTokenFactory.sol` — ERC-20 + AccessControl + Pausable + UUPSUpgradeable. Manages TCT and CCT minting/burning.
- `GoldPool.sol` — ERC-20 (Gold-LP) + AccessControl + ReentrancyGuard + Pausable + UUPSUpgradeable. Core Gold Pool engine with deposit(), lockCollateral(), protocolMint().
- `EscrowVault.sol` — AccessControl + ReentrancyGuard + Pausable. Per-trade escrow with release() and refund(). Emergency 3-of-5 multisig.
- `MilestonePayment.sol` — AccessControl + Pausable. State machine: PENDING > APPROVED > RELEASED > COMPLETED (or DISPUTED). 30/40/30 split.
- `TradeNFT.sol` — ERC-721 + AccessControl. Non-transferable (soulbound). Stores deal metadata hash.
- `InvoiceNFT.sol` — ERC-721 + AccessControl. Linked to parent TradeNFT. Stores AI verification results.
- `DIDVerifier.sol` — AccessControl. Maps platform user IDs to blockchain addresses with isVerified flag.
- `CreditScore.sol` — AccessControl + UUPSUpgradeable. On-chain credit score storage, queried by GoldPool/CashPool.
- `YieldDistributor.sol` — AccessControl + ReentrancyGuard. Monthly yield distribution pro-rata by LP share.

## Tech Stack

- **Blockchain:** Avalanche Evergreen Subnet (Snowman consensus, Subnet-EVM, 4 validator nodes)
- **Smart Contracts:** Solidity, Hardhat/Foundry, OpenZeppelin
- **Backend:** Application services layer (IAM, KYC, Credit Scoring, Trade Mgmt, Notifications)
- **Frontend:** 4 web portals (Provider, Trader, Admin, Regulator) — responsive, desktop-first, shared component library, WebSocket for real-time data
- **Infrastructure:** AWS me-south-1 (Bahrain) for UAE data residency. EC2 c5.2xlarge for validator nodes.
- **Security:** AWS CloudHSM (FIPS 140-2 Level 3), AES-256 encryption at rest, TLS 1.3, mTLS for internal services, JWT (RS256) auth with 15-min access tokens, TOTP MFA for admins
- **Oracle:** LBMA Gold Price feed every 15 minutes, 5% circuit breaker, 30-min staleness threshold

## Key Business Rules

- **LTV Ratio:** 70% maximum for gold-backed CCT minting ($143 gold locks per $100 CCT)
- **Concentration Limits:** Gold Pool: 20% per trade, 30% per provider. Cash Pool: 25% per trade, 25% per provider.
- **Reserve:** Gold Pool 10%, Cash Pool 15% — never pledged as collateral
- **Milestone Split:** Default 30/40/30 across 3 milestones per trade
- **Fee Distribution:** 70% provider yield, 20% platform revenue, 5% reserve fund, 5% operations
- **Backing Ratio:** Must be >= 100% at all times (VARA ARVA requirement)
- **Margin Call:** LTV at 85% triggers admin notification. Auto-liquidation at 95%.
- **Default Timeline:** 7-day grace > Day 8-60 late payment > Day 61 pre-default notice > Day 76 official default

## Regulatory Context

- **VARA (Dubai):** Full compliance with Virtual Assets Regulatory Authority framework (Law No. 4 of 2022)
- **AML/CFT:** GOAML integration for Suspicious Transaction Reports, sanctions screening (UN, OFAC, EU)
- **Data Residency:** UAE PDPL (Federal Decree-Law No. 45/2021) — all PII stays in UAE/GCC region
- **KYC:** Every participant KYC-verified via Shufti Pro. On-chain DID verification. Zero PII on-chain.
- **Smart Contract Upgrades:** 48-hour timelock, 3-of-5 multisig emergency bypass

## Development Phases

- **Phase 0 (MVP):** Gold Pool only, 3 pilot deals ($16M), core platform
- **Phase 2:** Cash Pool addition (CashPool.sol + PoolBridge.sol), zero changes to Gold Pool contracts
- **Future:** Silver Pool, Platinum, Real Estate Tokens, Government Bonds — extensible via new [Asset]Pool.sol contracts + oracle feed

## Testing & Quality

- Third-party smart contract audit (CertiK or equivalent) — target: 0 Critical, 0 High
- >90% test coverage for smart contracts
- Testing strategy by layer: unit, integration, E2E, smart contract, security, performance
- Pre-launch penetration test by certified third party
- Automated SAST/DAST in CI/CD pipeline

## Common Commands

```bash
# Smart contract development
npx hardhat compile          # Compile contracts
npx hardhat test             # Run contract tests
npx hardhat deploy           # Deploy to subnet

# Development
npm run dev                  # Start development server
npm run build                # Production build
npm run lint                 # Run linter
npm run test                 # Run test suite
```

## Important Notes

- Never store PII on-chain — only hashes and references
- All smart contract state changes must emit events (audit trail)
- HSM-managed keys — private keys never leave HSM boundary
- Zero-gas model — platform covers all gas costs for users
- Protocol-minted CCT is NOT fractional reserve — every CCT backed by 143% gold (70% LTV)
