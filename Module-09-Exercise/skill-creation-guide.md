# Module 09 — Creating New Skills
**Exercise Documentation | Raw Essentials Platform**

---

## What Is a Skill

A skill is a complete reusable AI workflow combining:
- A slash command (prompt template)
- Optional custom tool integration (fetching external context)
- Documented usage examples

Skills encode your team's institutional knowledge into repeatable, teachable patterns.

---

## Skill Anatomy

```
.claude/
├── commands/
│   └── jira2implementation.md    ← The prompt template (slash command)
├── tools/
│   └── get-jira-ticket.js        ← Optional: fetch external context
└── prompts/
    └── architecture-review.md   ← Longer reference prompts
```

---

## When to Create a New Skill

| Trigger | Example |
|---------|---------|
| You repeat the same prompt structure 3+ times | "Every time I start a feature I explain the same context" |
| Task needs Calibraint-specific conventions Claude doesn't know | Naming conventions, VARA compliance rules |
| Workflow involves fetching external context | Pull Jira ticket, Figma spec, or API schema automatically |
| You want to standardise a complex process for the whole team | PR review checklist, security audit protocol |

> Every time you catch yourself re-explaining the same thing to Claude, that explanation belongs in a skill. Convert tribal knowledge into institutional AI memory.

---

## Skill Already Completed: jira2implementation

### What jira2implementation Does
Takes a Jira ticket ID as input, fetches the full ticket details (description, acceptance criteria, linked specs), and produces a complete implementation plan for the Raw Essentials codebase including:
- Files to create/modify
- Contract functions to add
- API endpoints to build
- Frontend components needed
- Test cases to cover

### Skill File Structure

```
.claude/
├── commands/
│   └── jira2implementation.md   ← Main prompt: "Given this Jira ticket..."
└── tools/
    └── get-jira-ticket.js       ← Fetches ticket from Jira REST API
```

### How to Use

```bash
# In Claude Code interactive mode
> /jira2implementation RE-142

# Claude will:
# 1. Run get-jira-ticket.js to fetch RE-142 from Jira
# 2. Parse the ticket description and acceptance criteria
# 3. Map requirements to the Raw Essentials codebase
# 4. Produce a detailed implementation plan
```

### Why This Is a Skill (Not Just a Command)

It requires external context fetching (the Jira ticket) that a simple prompt can't do. The `get-jira-ticket.js` tool handles Jira API auth and ticket parsing, then passes the structured data to the Claude prompt.

---

## Exercise: Create a Second Skill — smart-contract-doc

### Purpose
Automatically generate NatSpec documentation for any Raw Essentials smart contract.

### Skill File

**`.claude/commands/smart-contract-doc.md`:**
```
You are a senior Solidity documentation specialist.
Given the provided smart contract, generate complete NatSpec documentation.

For every function, add:
@notice — what the function does (for end users)
@dev    — implementation details (for developers)
@param  — each parameter with its purpose and constraints
@return — return values

For the contract itself, add:
@title  — contract name and purpose
@author — Calibraint Technologies
@notice — what this contract does in the Raw Essentials system
@dev    — key design decisions and integration points

Follow Solidity NatSpec format exactly. Return only the documented contract.

Contract to document:
[Paste contract here]
```

### Usage
```bash
cat contracts/GoldPool.sol | claude /smart-contract-doc
```

---

## Key Takeaway

Skills are the highest-leverage investment in Claude productivity. One hour building a skill saves the whole team from writing sub-optimal prompts for the rest of the project. The jira2implementation skill alone eliminates ~15 minutes of context-setting per ticket — that's hours saved per sprint.
