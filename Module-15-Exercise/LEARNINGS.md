# LEARNINGS.md — Claude AI Development Log
**Mahesh | Raw Essentials Platform | Calibraint Technologies**
Started: March 2026

---

> After every significant Claude session, add an entry here with: what you learned, why it works, when to apply it, and a code example. This compounds over time — every insight makes every future session smarter.

---

## Entry 1 — Always Include File Path and Function Name
**Date:** 2026-03-25
**Session Context:** Debugging EscrowVault.sol release() function

**What I Learned:**
Including the specific file path and function name in every prompt reduces Claude's back-and-forth by ~60%. Claude immediately knows exactly where to focus.

**Why It Works:**
Claude reads the referenced file/function first, then your question. Without a path, it has to guess which file you mean, often asking clarifying questions.

**When to Apply:**
Every prompt that involves existing code. Even if you paste the code, still name the file.

**Example:**
```
❌ "Fix the bug in the release function"
✅ "Fix the bug in EscrowVault.sol:release() — it's throwing 'caller is not approved'
    when milestone state is COMPLETED but the escrow is still locked"
```

---

## Entry 2 — Plan Mode for Smart Contract Changes
**Date:** 2026-03-25
**Session Context:** Adding margin call logic to GoldPool.sol

**What I Learned:**
Plan mode is non-negotiable for any smart contract change. Even "simple" additions can have subtle interactions with existing modifiers, events, and state variables.

**Why It Works:**
Claude maps out all files that need changes (contract + tests + ABI types + frontend hooks) before writing any code. This prevents the common bug where the contract is updated but the tests or frontend types are not.

**When to Apply:**
Any .sol file change. Any change touching 3+ files. Any new event or state variable.

**Example:**
```bash
# Always
claude --plan "Add autoLiquidation trigger at 95% LTV to GoldPool.sol"
# Never
claude "Add autoLiquidation trigger to GoldPool.sol"
```

---

## Entry 3 — Sonnet vs Opus for Architecture vs Implementation
**Date:** 2026-03-25
**Session Context:** Module 01 model comparison exercise

**What I Learned:**
Sonnet hits its ceiling on multi-contract system design. The quality difference with Opus is dramatic for tasks requiring reasoning about interactions between multiple systems simultaneously.

**Why It Works:**
Multi-contract lifecycle design requires holding the state of 3–4 contracts in "working memory" while reasoning about invariants. Opus has deeper reasoning capacity for these simultaneous constraint problems.

**When to Apply:**
Use Opus when the task requires reasoning about interactions between multiple contracts, services, or layers simultaneously. Use Sonnet for single-contract, single-service, or single-component work.

**Code Example:**
```bash
# Sonnet sufficient (isolated function)
claude "Write lockCollateral() for GoldPool.sol"

# Opus required (multi-system interaction)
claude --model opus "Design the complete CCT flow from gold deposit through
trade financing to yield distribution, considering all 9 contracts"
```

---

## Entry 4 — .claudeignore is Mandatory for Blockchain Projects
**Date:** 2026-03-25
**Session Context:** Module 04 token management

**What I Learned:**
A blockchain project without .claudeignore loads typechain-types/, artifacts/, and node_modules/ into Claude's context — adding ~500K tokens of noise that actively degrades output quality.

**Why It Works:**
The typechain-types/ folder alone contains hundreds of auto-generated TypeScript interfaces that Claude tries to use as context, often producing code that references wrong type versions.

**When to Apply:**
Immediately when starting any blockchain/Node.js project with Claude Code.

**Example .claudeignore additions for Hardhat projects:**
```
artifacts/
cache/
typechain-types/
deployments/
coverage/
```

---

## Entry 5 — Use the /debug Command Before Asking for a Fix
**Date:** 2026-03-25
**Session Context:** Debugging JWT refresh race condition

**What I Learned:**
Asking Claude to "diagnose only, do NOT fix yet" before asking for a fix produces dramatically better fixes. The diagnosis step catches the real root cause rather than the surface symptom.

**Why It Works:**
When asked to "fix this", Claude optimistically chooses the most obvious fix. When asked to diagnose first, it considers multiple failure modes and selects the correct one.

**When to Apply:**
Any bug where the cause is not immediately obvious. Any production bug where the wrong fix would be worse than no fix.

**Prompt Pattern:**
```
Step 1: "Here is a bug. Diagnose the root cause ONLY. Do not suggest a fix yet. [paste error]"
Step 2: Review diagnosis. If wrong, challenge it.
Step 3: "Given this diagnosis, what are 3 possible fixes? List trade-offs for each."
Step 4: "Implement fix #2 with these constraints: [constraints]"
```

---

## Template for New Entries

```markdown
## Entry N — [Short Title]
**Date:** YYYY-MM-DD
**Session Context:** [What task triggered this insight]

**What I Learned:**
[The insight in 2-3 sentences]

**Why It Works:**
[The mental model or mechanism behind why this is true]

**When to Apply:**
[The trigger condition — "whenever X, do Y"]

**Code Example / Prompt Pattern:**
[Concrete example]
```
