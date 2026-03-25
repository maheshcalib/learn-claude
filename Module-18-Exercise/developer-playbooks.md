# Module 18 — Developer Workflow Playbooks
**Exercise Documentation | Raw Essentials Platform**

---

## Playbook 1: Starting a New Feature

### Applied to: "Add Proof of Reserves endpoint to Admin Console"

**Step 1 — Create a worktree:**
```bash
git worktree add ../re-feature-proof-of-reserves feature/proof-of-reserves
cd ../re-feature-proof-of-reserves
```

**Step 2 — Enter plan mode:**
```bash
claude --plan "Add Proof of Reserves feature:
- New GET /api/v1/admin/proof-of-reserves endpoint
- Returns: total TCT minted, total gold locked (troy oz), backing ratio, last audit timestamp
- Updates every 15 minutes (aligned with LBMA feed)
- Must be accessible to REGULATOR role (read-only)
- Frontend: ProofOfReservesWidget.tsx in Admin Console
- On-chain: query GoldPool.totalCollateral() and AssetTokenFactory.totalSupply()"
```

**Step 3 — Review the plan:**
Claude lists 6 files to touch. Review and verify:
- [ ] EscrowVault untouched (correct — no escrow logic needed)
- [ ] Admin portal only (correct — not visible in Provider/Trader portals)
- [ ] Test file included (correct)
- **Reject:** Plan didn't include a REGULATOR role guard → add instruction: "Add RolesGuard(Role.REGULATOR, Role.ADMIN)"

**Step 4 — Approve and execute:**
```bash
> approve
# Claude implements all 6 files
```

**Step 5 — Test:**
```bash
claude "Run the tests and fix any failures: /run npx hardhat test && npm run test:api"
```

**Step 6 — Review diff:**
```bash
git diff main | claude "Review this diff for issues specific to VARA compliance — check that no PII is exposed and that the backing ratio calculation is correct (must be >= 100% always)"
```

**Step 7 — PR:**
```bash
claude "Write a PR description for this diff following our template.
Include: what it does, VARA compliance notes, how to test it, screenshots needed"
```

---

## Playbook 2: Debugging a Hard Problem

### Applied to: "LTV calculation returning incorrect values for large gold deposits"

**Step 1 — Gather evidence:**
```bash
# Collect: error message, stack trace, relevant logs, failing test
npx hardhat test test/GoldPool.test.js 2>&1 > /tmp/test-output.txt
cat /tmp/test-output.txt
```

**Step 2 — Diagnose only (no fix yet):**
```bash
cat /tmp/test-output.txt | claude "Here is a failing test for GoldPool.sol.
Think step by step. Diagnose the root cause ONLY.
Do NOT suggest a fix yet. [test output]"
```

*Claude's diagnosis:* "The LTV calculation uses integer division before multiplying by 100, causing precision loss for deposits > 10,000 troy oz due to Solidity integer rounding."

**Step 3 — Challenge the diagnosis:**
```
"Is it specifically the order of operations, or could it be the oracle price
returned in the wrong unit (basis points vs USD)?"
```

*Claude confirms:* "Both. Primary cause is operation order. Secondary cause is oracle price unit assumption. Both must be fixed."

**Step 4 — Request 3 possible fixes:**
```bash
claude "Given this diagnosis, what are 3 possible fixes?
List trade-offs for each in terms of gas cost, precision, and upgrade risk."
```

**Step 5 — Implement chosen fix with constraints:**
```bash
claude "Implement Fix #2 (multiply before divide, using UD60x18 fixed-point).
Constraints:
- Do not change the function signature
- Add a test for the boundary case at 9,999 and 10,001 troy oz
- Add a NatSpec comment explaining the precision approach"
```

**Step 6 — Regression test:**
```bash
claude "Write a regression test that would have caught this precision bug
before it reached the test suite. Add it to test/GoldPool.test.js"
```

---

## Playbook 3: Code Review

### Applied to: Pre-merge review of EscrowVault changes

```bash
# Run the review command
git diff main -- contracts/EscrowVault.sol | claude /review-pr

# Address issues by severity — Critical first
# Fix all Critical and High items before requesting human review
# Document Medium items as follow-up tickets
```

**Result for this PR:**
- Critical: 1 (missing ReentrancyGuard on refund()) → Fixed immediately
- High: 1 (missing event emission on emergency withdrawal) → Fixed immediately
- Medium: 2 (gas optimisation opportunities) → Ticketed as RE-156
- Low: 3 (naming convention, comment formatting) → Fixed in same PR

**Time saved vs manual review:** ~45 minutes. Claude caught the reentrancy risk that human review missed on first pass.

---

## Playbook Summary

| Playbook | Claude Commands Used | Time Saved |
|----------|---------------------|------------|
| New Feature | `--plan`, `approve`, tests, `git diff pipe`, PR description | ~2 hours |
| Debug Hard Problem | Diagnose-only prompt, 3-fixes prompt, constrained implement | ~1 hour |
| Code Review | `/review-pr`, targeted fixes by severity | ~45 minutes |

---

## Key Takeaway

The playbooks turn ad-hoc Claude usage into repeatable, high-quality processes. Every developer on the team following the same playbooks means consistent quality regardless of experience level. The debugging playbook alone — diagnose before fixing — prevents the most common type of wasted debugging time: fixing the symptom instead of the root cause.
