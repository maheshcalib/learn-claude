# Module 11 — Git Worktrees: Parallel Development
**Exercise Documentation | Raw Essentials Platform**

---

## What Are Git Worktrees

Git worktrees let you check out multiple branches simultaneously in separate directories from a single repository. Combined with Claude Code, this means **multiple Claude agents working in parallel on different features** — no context switching, no stashing.

> Worktrees + Claude Code is the closest thing to cloning yourself. A single developer can run 3–4 parallel Claude sessions, each making production-quality progress on different features simultaneously.

---

## Setup & Core Commands

```bash
# Create a worktree for a new feature
git worktree add ../raw-essentials-feature-escrow feature/escrow-v2

# Create a worktree from an existing branch
git worktree add ../raw-essentials-hotfix hotfix/ltv-calculation

# List all active worktrees
git worktree list

# Remove a worktree when done (after merging)
git worktree remove ../raw-essentials-feature-escrow

# Prune stale worktree references
git worktree prune
```

---

## Parallel Development Patterns

| Pattern | Description | When to Use in Raw Essentials |
|---------|-------------|-------------------------------|
| Feature + Tests | Agent 1 builds the contract, Agent 2 writes tests | Any new smart contract feature |
| Frontend + Backend | Agent builds UI while another builds the API | New portal page (Provider dashboard) |
| Bug Fix + Refactor | Fix the bug in worktree 1, clean surrounding code in worktree 2 | Tech debt sprints |
| Multiple PRs | Run 3–4 independent tasks in separate worktrees concurrently | High-velocity sprints |

---

## Exercise: Parallel Development Scenario

### Scenario: Sprint with 2 features + 1 bug fix

```bash
# Main project (ongoing)
cd ~/raw-essentials
claude "Implement the YieldDistributor monthly distribution logic"

# Terminal 2: Feature branch
git worktree add ../re-feature-cashpool feature/cash-pool-phase2
cd ../re-feature-cashpool
claude "Create CashPool.sol following GoldPool.sol architecture with direct CCT transfer instead of protocol minting"

# Terminal 3: Hotfix branch
git worktree add ../re-hotfix-ltv hotfix/ltv-oracle-staleness
cd ../re-hotfix-ltv
claude "Fix: LTV calculation in GoldPool.sol is not checking LBMA price feed staleness threshold (30 min)"
```

### Result
All three Claude sessions run simultaneously with:
- Zero context switching between tasks
- Each session has its own isolated branch
- No stashing or WIP commits needed
- Independent test runs per worktree

---

## Raw Essentials Worktree Strategy

Recommended worktree setup for a typical sprint:

```
raw-essentials/           ← main/develop branch (ongoing feature work)
raw-essentials-contracts/ ← feature/smart-contracts (Solidity work)
raw-essentials-api/       ← feature/api-endpoints (backend work)
raw-essentials-ui/        ← feature/portal-updates (frontend work)
```

One developer, four parallel Claude sessions, four features shipping simultaneously.

---

## Important Notes

- Each worktree shares the same Git history and object store — no disk space duplication of the repo history
- Each worktree has its own `node_modules` — run `npm install` in each worktree separately
- CLAUDE.md is shared across all worktrees (it's in the git repo) — consistent context everywhere
- `.claudeignore` is also shared — consistent noise filtering everywhere

---

## Key Takeaway

Git worktrees transform Claude Code from a sequential assistant into a parallel development team. The combination of worktrees + Claude Code is the primary mechanism for achieving the 3–5× throughput target in the AI Developer Mastery programme.
