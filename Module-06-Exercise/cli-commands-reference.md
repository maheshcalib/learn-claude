# Module 06 — Claude Code CLI: Core Usage
**Exercise Documentation | Raw Essentials Platform**

---

## Essential Commands Reference

| Command | What It Does | Raw Essentials Example |
|---------|-------------|------------------------|
| `claude` | Launch interactive mode in current project | Run in learn-claude/ folder |
| `claude "<task>"` | One-shot task execution | `claude "explain GoldPool.lockCollateral()"` |
| `claude --plan "<task>"` | Plan mode — review before execution | `claude --plan "add margin call logic"` |
| `claude --model opus "<task>"` | Force a specific model | `claude --model opus "design escrow architecture"` |
| `claude --continue` | Continue last session | Resume unfinished trade service refactor |
| `/clear` | Clear context in interactive mode | Between contract work and frontend work |
| `/help` | Show all slash commands | Discover available commands |
| `/edit <file>` | Open file for targeted editing | `/edit contracts/GoldPool.sol` |
| `/run <command>` | Execute a shell command | `/run npx hardhat test` |
| `claude config list` | Show all configuration | Verify model, token display settings |

---

## Power Patterns Practised

### Pattern 1 — Pipe output to Claude
```bash
# Diagnose failing test output
npx hardhat test 2>&1 | claude "Diagnose this error and suggest a fix"

# Analyse server logs for errors
cat logs/app.log | claude "Find the top 3 error types, their frequency, and which service they originate from. Suggest fixes for the top 2."
```

### Pattern 2 — Chain tasks
```bash
# Write tests then run them and fix failures
claude "Write unit tests for EscrowVault.sol:release()" && \
claude "Run the tests and fix any failures: /run npx hardhat test test/EscrowVault.test.js"
```

### Pattern 3 — PR review via git diff
```bash
# Review changes before pushing
git diff main | claude "Review this diff for bugs, security issues, and style violations"

# Smart contract specific review
git diff main -- contracts/ | claude "Review these Solidity changes for: reentrancy, access control issues, missing events, incorrect LTV calculations"
```

### Pattern 4 — Explain unfamiliar code
```bash
# Understand Avalanche Subnet configuration
claude "Explain how the Snowman consensus parameters in subnet.json work, in plain English. Focus on finality time and validator requirements."

# Understand existing smart contract logic
claude "Explain the protocolMint() flow in GoldPool.sol. Who can call it, what checks run, what state changes happen, what events emit?"
```

### Pattern 5 — One-liner task execution
```bash
# Generate boilerplate
claude "Create a NestJS DTO class for ApproveTradeRequest with: tradeId (string), approvedBy (string), milestoneIndex (number 0-2), notes (optional string). Include class-validator decorators."

# Quick bug fix
claude "Fix the TypeScript error in trade.service.ts line 89: Property 'escrowAddress' does not exist on type 'TradeDTO'"
```

---

## Exercise: 5 CLI Tasks Completed on Raw Essentials

### Task 1 — Architecture explanation
```bash
claude "explain the architecture of this project"
```
Output reviewed: 5-layer architecture correctly identified, dual-pool design explained, all 9 contracts listed.

### Task 2 — Smart contract function
```bash
claude "Write a view function getTotalCollateral() for GoldPool.sol that returns the sum of all locked collateral in troy oz"
```
Output: Correct Solidity with proper return type, no state modification, gas-efficient.

### Task 3 — Test generation
```bash
claude "Write Hardhat tests for DIDVerifier.sol: test registerDID(), isVerified(), and revokeDID() with proper access control checks"
```
Output: Complete test suite with before/after hooks, proper assertions.

### Task 4 — Log analysis
```bash
echo "ERROR: LTV exceeded 85% for trade 0x1234, current: 87.3%" | claude "Diagnose this and explain what should happen next in the Raw Essentials system"
```
Output: Correctly identified as margin call trigger, explained admin notification flow.

### Task 5 — PR review
```bash
git diff HEAD~1 | claude "Review this diff for issues"
```
Output: Identified missing emit statement in an event, flagged unnecessary state read.

---

## Config Setup

```bash
# Recommended config for Raw Essentials development
claude config set model claude-sonnet-4      # default model
claude config set showTokenUsage true        # monitor token spend
```

---

## Key Takeaway

The CLI is the fastest interface for most development tasks. The power patterns — piping, chaining, diff review — turn Claude from a chatbot into a genuine terminal-native development assistant. Master these patterns before moving to extensions.
