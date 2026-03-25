# Module 03 — Plan Mode: Think Before You Build
**Exercise Documentation | Raw Essentials Platform**

---

## What Is Plan Mode

Plan mode instructs Claude Code to produce a **complete implementation plan** — listing every file it will touch, every change it will make, and why — **before executing a single write**. You review and approve before any code is modified.

---

## How to Activate Plan Mode

```bash
# Method 1: CLI flag
claude --plan "Add JWT refresh token rotation to auth module"

# Method 2: Interactive mode
> /plan Add JWT refresh token rotation to auth module

# Method 3: CLAUDE.md rule (always plan for complex tasks)
# Add to CLAUDE.md:
Always enter plan mode for tasks touching more than 3 files.
```

---

## When to Use Plan Mode — Decision Table

| Situation | Use Plan Mode? | Reason |
|-----------|----------------|--------|
| Touching 3+ files | ✅ Always | Risk of cascading unintended changes |
| Database schema changes | ✅ Always | Irreversible, needs full visibility |
| Refactoring a module | ✅ Always | Side effects across multiple files |
| New feature (API + UI + tests) | ✅ Always | Full-stack cross-cutting concern |
| Adding a single function | ❌ Overkill | Scope is clear and contained |
| Fixing a typo or small bug | ❌ Overkill | Single-file, low risk |
| Writing a new test file | ❌ Overkill | Isolated, no production code touch |

---

## Exercise 1 — Plan Mode Demo on Raw Essentials Task

### Task Given to Claude in Plan Mode

```
claude --plan "Add a margin call notification system to GoldPool.sol:
- Emit MarginCallTriggered event when LTV reaches 85%
- Add auto-liquidation trigger at 95% LTV
- Update the Admin console to show active margin calls
- Add a notification service call to alert admins"
```

### Plan Output (What Claude Produced Before Writing Any Code)

**Files to be touched:**
1. `contracts/GoldPool.sol` — Add LTV threshold constants (85%, 95%), add MarginCallTriggered event, modify deposit() to check and emit
2. `contracts/GoldPool.sol` — Add autoLiquidate() internal function, call from LTV checker
3. `test/GoldPool.test.js` — Add tests for 85% and 95% LTV scenarios
4. `backend/src/notifications/notification.service.ts` — Add sendMarginCallAlert() method
5. `backend/src/admin/admin.service.ts` — Add getActiveMarginCalls() query
6. `frontend/src/portals/admin/MarginCallsPanel.tsx` — New React component

**Order of execution:**
1. Smart contract changes first (foundation)
2. Backend notification service (no UI dependency)
3. Admin API endpoint
4. Frontend component (depends on API)
5. Tests last (verify everything)

**Why each change:** [Claude explains the reasoning for each file modification]

**What will NOT be changed:** Provider Portal, Trader Portal, CashPool.sol, YieldDistributor.sol

### Value Demonstrated

By reviewing this plan before approving, I could:
- Catch that the test file was missing (Claude added it after I asked)
- Verify the execution order was correct (contract before backend)
- Confirm that unrelated files would not be touched
- Approve with confidence that the implementation scope was correct

---

## Exercise 2 — CLAUDE.md Plan Mode Rule

Added the following to the project CLAUDE.md:

```markdown
## Plan Mode Rules
Always enter plan mode for tasks that:
- Touch more than 3 files
- Modify any smart contract (.sol files)
- Change database schema or migrations
- Add new API endpoints
- Involve multi-layer changes (contract + backend + frontend)

Never use plan mode for:
- Writing new test files only
- Adding JSDoc comments
- Fixing TypeScript type errors in a single file
- Updating a single config value
```

---

## Key Takeaway

> Plan mode is the difference between a surgeon and a butcher. Never let Claude touch multiple files without a plan you have reviewed first.

Plan mode adds ~30 seconds of review time and saves hours of debugging unintended changes across a multi-layer codebase like Raw Essentials.
