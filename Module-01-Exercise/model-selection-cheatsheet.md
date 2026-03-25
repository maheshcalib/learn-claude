# Claude Model Selection Cheat Sheet
**Raw Essentials Platform / Calibraint Stack**
Updated: March 2026

---

## Quick Decision Rule

```
Complex multi-step reasoning / architecture / agent orchestration? → claude-opus-4
Real-time UI / autocomplete / classification / high-volume?        → claude-haiku-4-5
Everything else (90% of dev tasks)                                 → claude-sonnet-4  ← DEFAULT
```

---

## Task-by-Task Reference

| Task Type | Model | Why |
|-----------|-------|-----|
| Write a Solidity function | Sonnet | Well-scoped, handles perfectly |
| Debug TypeScript / NestJS error | Sonnet | Targeted, fast turnaround |
| Create React/AntD component | Sonnet | Standard UI work |
| Write unit / integration tests | Sonnet | Repetitive structure |
| PR code review (`git diff` pipe) | Sonnet | Pattern recognition |
| Explain unfamiliar code | Sonnet | Reading comprehension |
| Generate API documentation | Sonnet | Structured output generation |
| Refactor a service or module | Sonnet | Focused scope |
| Design multi-contract architecture | **Opus** | Deep system reasoning required |
| Multi-agent orchestration prompts | **Opus** | Complex coordination |
| Schema design with VARA compliance | **Opus** | Complex constraint reasoning |
| Smart contract security audit | **Opus** | Subtle vulnerability detection |
| Full-stack feature from scratch | **Opus** | Multi-file cross-layer design |
| Classify log entries | Haiku | High-volume, speed > depth |
| Autocomplete / inline suggestion | Haiku | Real-time, low latency |
| Batch label/tag operations | Haiku | Cost efficiency at scale |

---

## Raw Essentials Specific Guidelines

**Always Sonnet:**
- Writing individual contract methods (lockCollateral, protocolMint, release, etc.)
- NestJS CRUD endpoints with standard patterns
- KYC service integration code
- React components for Provider/Trader/Admin portals
- Writing tests for individual functions

**Always Opus:**
- Designing interactions between GoldPool + EscrowVault + MilestonePayment
- VARA compliance architecture review
- Multi-agent subagent orchestration design
- Avalanche Evergreen Subnet configuration decisions
- Security threat modelling for the escrow flow

---

## Cost Reference (relative)

| Model | Relative Input Cost | Relative Output Cost |
|-------|--------------------|--------------------|
| claude-haiku-4-5 | 1× | 1× |
| claude-sonnet-4 | ~5× | ~15× |
| claude-opus-4 | ~75× | ~75× |

> Using Opus for tasks Sonnet can handle = burning ~15× more budget for zero quality gain.

---

## How to Log Your Model Usage

```bash
# After each session, log it
node .claude/model-logger.js log --model sonnet --task "write escrow release function" --quality 5

# Weekly review
cat .claude/session-log.jsonl | jq '.model' | sort | uniq -c
```

**Target distribution:** Sonnet 80%+, Opus <20%, Haiku for batch work
