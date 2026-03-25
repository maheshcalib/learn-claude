# Module 04 — Token Tracking & Context Management
**Exercise Documentation | Raw Essentials Platform**

---

## Why Tokens Matter

Tokens are the unit of **cost AND quality**:
- Too few tokens in context → Claude lacks information → incorrect output
- Too many irrelevant tokens → Claude gets confused AND costs more
- Goal: **high signal-to-noise in your context window**

---

## Exercise 1 — Enable Token Tracking

### Configuration

```bash
# Show token usage after every response in Claude Code
claude config set showTokenUsage true

# Verify the setting
claude config list | grep token
```

### Monitor via Anthropic Console
Navigate to: `https://console.anthropic.com` → Usage dashboard

### In API calls — track programmatically
```javascript
const response = await anthropic.messages.create({ ... });
console.log('Input tokens:', response.usage.input_tokens);   // context tokens
console.log('Output tokens:', response.usage.output_tokens); // generation tokens
```

---

## Exercise 2 — Create .claudeignore File

Created `.claudeignore` in the Raw Essentials project root to exclude noise from Claude's context:

```
# Build artifacts
node_modules/
dist/
build/
.next/
coverage/

# Environment & secrets
.env
.env.*
*.log
*.lock

# Large generated files
package-lock.json
yarn.lock
pnpm-lock.yaml

# IDE and OS
.DS_Store
.vscode/
.idea/
*.swp

# Blockchain artifacts (large, generated)
artifacts/
cache/
typechain-types/

# Test coverage reports
lcov-report/
```

This prevents Claude from ingesting ~50MB of node_modules and build artifacts that add noise with zero context value.

---

## Context Management Rules Applied

| Rule | How Applied in Raw Essentials |
|------|-------------------------------|
| Use .claudeignore | Excludes node_modules, dist, artifacts, .env |
| Never paste entire files | Reference specific functions like `GoldPool.sol:lockCollateral()` |
| Use /clear between unrelated tasks | Clear context between smart contract work and frontend work |
| Use CLAUDE.md for persistent context | Architecture, conventions loaded every session automatically |
| Prefer specific file paths | `claude "review auth.service.ts:validateJWT()"` not "look at the whole project" |

---

## Exercise 3 — Context Budget Awareness

### Token estimates for Raw Essentials context

| Context Element | Approx Tokens | Include? |
|-----------------|---------------|---------|
| CLAUDE.md (full) | ~2,000 | Always ✅ |
| Single .sol contract | ~1,500 | When working on it ✅ |
| All 9 .sol contracts | ~13,500 | Only for architecture review |
| Full NestJS service | ~3,000 | When working on it ✅ |
| node_modules (without .claudeignore) | ~500,000+ | Never ❌ |
| package-lock.json | ~100,000 | Never ❌ |

### Practical rule
> A lean context of 5–10K tokens on the relevant files outperforms a bloated context of 100K+ tokens with irrelevant code. Claude works like a developer — give it only the files needed for the current task.

---

## Key Takeaway

Token management is not just a cost concern — it directly impacts output quality. A cluttered context window is the #1 cause of Claude producing code that doesn't match your actual codebase conventions.
