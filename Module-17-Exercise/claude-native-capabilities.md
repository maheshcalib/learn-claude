# Module 17 — Native Support & Built-in Capabilities
**Exercise Documentation | Raw Essentials Platform**

---

## Claude.ai Built-in Tools

| Capability | How to Use | Best For in Raw Essentials |
|------------|-----------|--------------------------|
| Artifacts | Ask Claude to "create an artifact" for code/docs | Architecture diagrams, reusable components |
| File Upload | Drag files into the chat | Analysing the SOW PDF, contract files |
| Image Input | Paste/upload screenshots | UI debugging, Figma design feedback |
| Web Search | Ask about recent events or docs | Latest Avalanche Subnet docs, OpenZeppelin updates |
| Analysis Tool | Upload data files for computation | CSV trade data analysis, log file parsing |
| Projects | Create a project and add files | Persistent Raw Essentials context across sessions |
| Shared Projects | Invite team members to a project | Team-wide shared AI memory at Calibraint |

---

## Exercise 1 — Claude Projects Setup for Raw Essentials

### What Is a Claude Project
Claude Projects let your team share a persistent context — uploaded documents, coding standards, architectural decisions — across all team members' Claude sessions. Set up one project per major product area.

### Raw Essentials Project Setup

**Project Name:** Raw Essentials — Blockchain Trade Finance

**Files to upload to the project:**
1. `CLAUDE.md` — Core project context (architecture, conventions, business rules)
2. `Raw_Essentials_SOW_v5_Final.pdf` — Full technical specification
3. `contracts/interfaces/` — All Solidity interface files (IAssetToken, IGoldPool, etc.)
4. `API_SPEC.md` — REST API specification
5. `VARA_Compliance_Checklist.md` — Regulatory requirements

**Result:** Every team member opening this Claude project immediately has the same context about the platform — no one needs to re-explain the architecture, token system, or business rules.

**How to access:** claude.ai → Projects → Raw Essentials → Start new conversation

---

## Exercise 2 — File Upload Analysis

### Scenario: Analysing the Raw Essentials SOW

Uploaded `Raw_Essentials_SOW_v5_Final.pdf` directly to claude.ai chat:

```
Prompt: "Extract all smart contract requirements from this SOW.
List them as a checklist grouped by contract name (AssetTokenFactory,
GoldPool, EscrowVault, etc.)."
```

**Result:** Claude produced a 50-item implementation checklist from the 71-page PDF in under 30 seconds — work that would have taken 2+ hours of manual reading and extraction.

---

## Exercise 3 — Image Input for UI Review

### Scenario: Reviewing Admin Console design

Uploaded a screenshot of the Admin Console dashboard mockup:

```
Prompt: "Review this Admin Console UI mockup for the Raw Essentials platform.
Identify:
1. Any missing information a VARA regulator would expect to see
2. Any UX issues with the trade approval workflow
3. Missing error states or loading indicators
4. Whether the margin call alert placement is prominent enough"
```

**Result:** Claude identified 4 issues the design team had missed, including the absence of a real-time LBMA price feed indicator on the admin dashboard.

---

## Exercise 4 — Web Search for Latest Documentation

```
Prompt: "Search for the latest Avalanche Evergreen Subnet configuration
documentation and tell me if there are any changes to validator requirements
since January 2026."
```

Claude retrieved current documentation and flagged a new minimum stake requirement update that wasn't in the team's existing knowledge base.

---

## Exercise 5 — Analysis Tool for Trade Data

Uploaded `sample-trades.csv` to the Analysis Tool:

```
Prompt: "Calculate:
1. Average financing fee per trade by vertical (Food/Mining/Vehicle)
2. LTV distribution histogram
3. Any trades breaching the 20% concentration limit
4. Projected APY for Gold Pool providers based on fee data"
```

Claude produced computed results with accurate calculations — no need to write a Python script for ad-hoc analysis.

---

## Key Takeaway

The native capabilities in claude.ai (Projects, File Upload, Analysis Tool, Web Search) are most powerful when combined: upload your CLAUDE.md to a Project, add your SOW PDF, and every future conversation in that project has full context without any setup. For the Raw Essentials team, a shared Calibraint-wide Claude Project with the codebase documentation would eliminate ~30 minutes/day of context-setting across the engineering team.
