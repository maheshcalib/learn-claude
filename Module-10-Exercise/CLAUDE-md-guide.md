# Module 10 — The CLAUDE.md File: Local & Global
**Exercise Documentation | Raw Essentials Platform**

---

## Two Levels of CLAUDE.md

| Level | Location | Scope | Contents |
|-------|----------|-------|---------|
| Project | `project-root/CLAUDE.md` | This repo only | Tech stack, architecture, conventions, commands |
| Global | `~/.claude/CLAUDE.md` | All projects | Personal preferences, formatting style, default behaviours |

Claude Code reads both automatically at the start of every session — the global CLAUDE.md first, then the project CLAUDE.md (which can override global settings).

---

## Exercise 1 — Project CLAUDE.md (Already Completed in Module 00)

The Raw Essentials CLAUDE.md is already complete with 11 sections. See `learn-claude/CLAUDE.md` or `learn-claude/1-Exercise/CLAUDE.md` for the full content.

Key sections already included:
- Project Overview (platform purpose, key metrics)
- Architecture (5-layer, dual-pool design, on-chain vs off-chain boundary)
- Token System (TCT, CCT, LP tokens, TradeNFT, InvoiceNFT)
- Smart Contracts (all 9 contracts with their OpenZeppelin inheritance)
- Tech Stack (full stack, AWS region, security setup)
- Key Business Rules (LTV, concentration limits, fee distribution)
- Regulatory Context (VARA, AML/CFT, data residency)
- Development Phases (MVP through future)
- Testing & Quality (audit targets, coverage requirements)
- Common Commands (hardhat, npm scripts)
- Important Notes (zero PII on-chain, HSM keys, zero-gas model)

---

## Exercise 2 — Global CLAUDE.md Created

Created `~/.claude/CLAUDE.md` (template saved as `global-CLAUDE-template.md` in this folder) with:
- Personal role and communication preferences
- Default code style preferences
- Always/never behaviours
- Favourite prompt patterns
- Cross-project technology stack

---

## Exercise 3 — Documenting New Learnings in CLAUDE.md

Practice: After discovering a pattern or gotcha during development, add it to CLAUDE.md immediately.

### Pattern added to Raw Essentials CLAUDE.md:

```markdown
## Known Gotchas

### Smart Contracts
- GoldPool.protocolMint(): always check LBMA price freshness (< 30 min) before calling
- EscrowVault.release(): requires 3-of-5 multisig approval for amounts > $1M
- TypeORM: always use .save() not .update() when you need lifecycle hooks to fire
- AntD Table: always set rowKey to a unique field — defaults to index which breaks sorting

### Development
- claude config set model must be run per-machine, not committed to git
- .claudeignore changes take effect immediately in next session (no restart needed)
- Plan mode with complex Solidity tasks often needs claude-opus-4 for accurate plans
```

---

## The Compounding Effect

> Every new insight added to CLAUDE.md makes every future Claude session smarter. After 3 months, your CLAUDE.md becomes a comprehensive institutional memory that a new team member could onboard from.

The Raw Essentials CLAUDE.md is already at ~1,800 tokens and captures the essential context needed for every development session. This eliminates the need to re-explain the architecture, tech stack, and conventions in every prompt.

---

## Key Takeaway

CLAUDE.md is the single most important file for long-term Claude Code productivity. The 30 minutes spent writing a thorough CLAUDE.md saves 5+ minutes of context-setting on every subsequent session, and prevents Claude from making decisions that contradict your conventions.
