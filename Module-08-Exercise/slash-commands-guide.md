# Module 08 — Slash Commands & Custom Skills
**Exercise Documentation | Raw Essentials Platform**

---

## What Are Slash Commands

Slash commands are Markdown files stored in `.claude/commands/` that act as reusable prompt templates. Type `/command-name` in Claude Code to execute them. They encode your team's best practices so every developer uses the same high-quality starting prompt.

---

## Commands Created in This Exercise

| Command | File | Purpose |
|---------|------|---------|
| `/review-pr` | review-pr.md | Full PR review checklist — Solidity + TypeScript + React |
| `/create-component` | create-component.md | React/AntD component scaffold with conventions |
| `/write-tests` | write-tests.md | Unit + integration test generation for contracts, NestJS, React |
| `/explain-code` | explain-code.md | Plain-English code explanation with risk analysis |
| `/security-audit` | security-audit.md | Security-focused code review with VARA compliance |
| `/api-design` | api-design.md | REST API endpoint design and review |
| `/debug` | debug.md | Structured 5-step debugging workflow |

---

## How to Install

Copy the `commands/` folder to your project's `.claude/` directory:

```bash
cp -r Module-08-Exercise/commands/ .claude/commands/
```

Then in Claude Code interactive mode:
```bash
> /review-pr
# Paste your git diff and Claude will run the full review
```

---

## Key Design Principles

Each command was built with the 5-Part Prompt Formula:
1. **Role** — "You are a senior Calibraint engineer..."
2. **Context** — Raw Essentials platform, specific tech stack, VARA compliance requirements
3. **Task** — Exactly what to do (structured checklist)
4. **Constraints** — What NOT to do, naming conventions, no PII
5. **Output Format** — Precise structure (Critical/High/Medium/Low, specific sections)

---

## Usage Examples

```bash
# PR review
git diff main | claude /review-pr

# Write tests
cat contracts/GoldPool.sol | claude /write-tests

# Debug an error
cat logs/error.log | claude /debug

# Security audit
cat contracts/EscrowVault.sol | claude /security-audit
```

---

## Key Takeaway

Slash commands transform "what prompt should I write?" into "which command should I use?". Every developer on the team benefits from the institutional knowledge baked into each command — no one starts from a blank prompt for repetitive tasks.
