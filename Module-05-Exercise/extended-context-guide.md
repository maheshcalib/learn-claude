# Module 05 — Extended Context & Context Windows
**Exercise Documentation | Raw Essentials Platform**

---

## Context Window Reference

| Model | Context Window | Best Use for Raw Essentials |
|-------|---------------|---------------------------|
| claude-opus-4 | 200K tokens | Full codebase architecture review, complex multi-file reasoning |
| claude-sonnet-4 | 200K tokens | Large feature work, extended sessions with multiple files |
| claude-haiku-4-5 | 200K tokens | Batch processing, log analysis at scale |

All current Claude models support 200K tokens (~150,000 words or ~600 pages of code).

---

## Extended Thinking

Extended thinking allows Claude to reason through complex problems **before** answering. Enable it for:
- Architecture decisions
- Debugging hard problems
- System design across multiple contracts
- Security vulnerability analysis

```javascript
// Enable in API calls
const response = await anthropic.messages.create({
  model: "claude-opus-4",
  max_tokens: 8000,
  thinking: {
    type: 'enabled',
    budget_tokens: 10000  // how many tokens Claude can "think" with
  },
  messages: [{ role: "user", content: "Design the complete escrow lifecycle..." }]
});
```

---

## Exercise 1 — Context Window Strategy for Raw Essentials

### Scenario: Full trade lifecycle review

When reviewing the complete Raw Essentials trade lifecycle (GoldPool + EscrowVault + MilestonePayment + TradeNFT), the total context would be:

```
CLAUDE.md:              ~2,000 tokens
GoldPool.sol:           ~1,800 tokens
EscrowVault.sol:        ~1,500 tokens
MilestonePayment.sol:   ~1,200 tokens
TradeNFT.sol:           ~800 tokens
InvoiceNFT.sol:         ~800 tokens
DIDVerifier.sol:        ~600 tokens
CreditScore.sol:        ~600 tokens
YieldDistributor.sol:   ~900 tokens
AssetTokenFactory.sol:  ~1,000 tokens
---
TOTAL:                  ~11,200 tokens (well within 200K limit)
```

**Conclusion:** Even with all 9 smart contracts loaded, we're at ~6% of the 200K context limit. This means we can comfortably load the entire contract suite for architecture discussions.

---

## Exercise 2 — Extended Thinking Demo

### Task: Use extended thinking for security review

```bash
claude --model opus "Using extended thinking, review GoldPool.sol's protocolMint()
function for: reentrancy vulnerabilities, LTV manipulation attacks, oracle
manipulation risks. Think step by step before answering."
```

### Why extended thinking helps here:
- Reentrancy analysis requires tracing all possible call paths
- LTV manipulation requires reasoning about timing attacks
- Oracle manipulation requires reasoning about LBMA price feed edge cases

Without extended thinking: Claude might miss subtle multi-step attack vectors.
With extended thinking: Claude traces each attack path systematically before producing output.

---

## Exercise 3 — Context as Working Memory

### The mental model:
> Think of context as working memory. A cluttered desk (irrelevant files in context) slows everyone down. A clean desk (targeted context) enables deep focus.

### Applied to Raw Essentials development sessions:

**Bad context (cluttered):**
```bash
claude "fix the bug in escrow"  # no files specified, Claude guesses
```

**Good context (targeted):**
```bash
claude "The escrow release is failing when milestone is in DISPUTED state.
Here is EscrowVault.sol:release() and the failing test:
[paste only the specific function and test]"
```

**Result:** Targeted context produces a fix on the first attempt. Cluttered context wastes 2-3 turns clarifying what the problem is.

---

## Key Takeaway

The 200K context window is a resource — use it strategically. Load only the files relevant to the current task, keep CLAUDE.md always in context via the `claude init` system, and use extended thinking only for genuinely complex reasoning tasks where the extra token cost is justified by the quality improvement.
