# Module 13 — Subagents & Multi-Agent Workflows
**Exercise Documentation | Raw Essentials Platform**

---

## What Are Subagents

Subagents are Claude instances orchestrated by a primary Claude agent to work on sub-tasks in parallel. The orchestrator breaks a complex task into pieces, delegates each to a subagent, collects results, and synthesises them.

---

## When to Use Multi-Agent

| Scenario | Use Multi-Agent? | Why |
|----------|-----------------|-----|
| Simple bug fix | ❌ No | Single agent is faster and cheaper |
| Full feature (API + UI + tests + docs) | ✅ Yes | Parallelise across 3–4 streams |
| Codebase-wide refactor | ✅ Yes | Agent per module, orchestrator merges |
| Data pipeline analysis | ✅ Yes | Agent per data source, synthesiser combines |
| PR review | ❌ No | Single focused review is better |
| Smart contract audit | ✅ Yes | Agent per contract, orchestrator produces report |

> Multi-agent only pays off when tasks are genuinely parallelisable and independent. Tightly coupled tasks still need a single agent — coordination overhead exceeds parallelism gains for small tasks.

---

## Orchestration Pattern

### Example: Invoice Approval Feature (Full Stack)

```
Orchestrator Prompt:
"You are the orchestrator for building the Invoice Approval feature
for the Raw Essentials platform.

Spawn three subagents in parallel:

1. Backend Agent:
   - Create InvoiceNFT.sol contract with mint(), verify(), invalidate()
   - Create POST /api/v1/invoices/approve NestJS endpoint
   - Write unit tests for both

2. Frontend Agent:
   - Create InvoiceApprovalPanel.tsx React component (AntD)
   - Create useInvoiceApproval.ts custom hook
   - Handle loading, error, and success states

3. Test Agent:
   - Write Hardhat integration tests for the full invoice approval flow
   - Write e2e Playwright tests for the frontend approval workflow

Collect outputs from all three agents.
Resolve any conflicts (shared type definitions, API contract).
Produce a final PR-ready implementation with all files."
```

---

## Exercise: Three-Agent Raw Essentials Workflow

### Task: Margin Call System

**Agent 1 — Smart Contract:**
- Add MarginCallTriggered event to GoldPool.sol
- Add margin call tracking mapping
- Write Hardhat tests

**Agent 2 — Backend:**
- Create MarginCallService in NestJS
- Add WebSocket event for real-time admin notification
- Add GET /api/v1/admin/margin-calls endpoint

**Agent 3 — Frontend:**
- Create MarginCallsPanel.tsx for Admin Console
- Real-time update via WebSocket
- Alert badge in admin navigation

**Orchestrator:**
- Define shared types (MarginCallEvent, MarginCallDto) first
- Distribute to three agents simultaneously
- Merge: resolve TypeScript type mismatches
- Produce: final implementation PR

---

## Practical Execution with Claude Code

```bash
# Using git worktrees for true parallelism (Module 11 + Module 13 combined)

# Worktree 1 - Smart contract agent
cd ../re-contracts && claude "Implement margin call system in GoldPool.sol: ..."

# Worktree 2 - Backend agent (simultaneously)
cd ../re-backend && claude "Implement MarginCallService and admin endpoint: ..."

# Worktree 3 - Frontend agent (simultaneously)
cd ../re-frontend && claude "Implement MarginCallsPanel.tsx: ..."

# Main worktree - Orchestrator merges
cd ~/raw-essentials && claude "Merge the margin call implementation from three branches:
feature/contracts-margin-call, feature/backend-margin-call, feature/ui-margin-call.
Resolve type conflicts and produce a clean PR."
```

---

## Key Takeaway

Multi-agent workflows + git worktrees is the most powerful productivity pattern in the AI Developer Mastery programme. A full-stack feature that would take 2–3 days in sequential development can be delivered in a single focused session with three parallel agents. The investment is in designing good agent boundaries (independent, clearly scoped tasks with defined interfaces).
