# Module 07 — Extensions: Browser, VS Code & Beyond
**Exercise Documentation | Raw Essentials Platform**

---

## VS Code Extension Setup

### Installation Steps
1. Open VS Code
2. Go to Extensions (`Cmd/Ctrl+Shift+X`)
3. Search for "Claude" → Install the official **Anthropic** extension
4. Sign in with your Anthropic account

### Key Features Used

| Feature | How to Trigger | Best For in Raw Essentials |
|---------|---------------|--------------------------|
| Inline chat | `Cmd/Ctrl+Shift+C` | Ask about the file you're editing |
| Inline edit | Select code → Right-click → "Ask Claude" | Fix a specific function in-place |
| Error lens | Hover over red underline | Explain and fix TypeScript / Solidity errors |
| File context | Automatic | Claude sees what file you're in |

### VS Code Workflow Examples

**Example 1 — Fix error in GoldPool.sol:**
1. Open `contracts/GoldPool.sol` in VS Code
2. See TypeScript/Solidity error on line 45
3. Hover → click "Ask Claude to explain"
4. Claude explains the error and suggests a fix in the sidebar
5. Apply fix with one click

**Example 2 — Explain selected code:**
1. Select the `protocolMint()` function
2. Right-click → "Ask Claude"
3. Type: "Explain this function and identify any risks"
4. Get explanation without leaving the editor

**Example 3 — Inline chat for new code:**
1. Position cursor where new code should go
2. Press `Cmd+Shift+C`
3. Type: "Add a view function that returns the current backing ratio"
4. Claude inserts the code inline

---

## Browser Extension Setup

### Installation
1. Open Chrome Web Store
2. Search "Claude for Chrome" → Install official extension
3. Pin to toolbar for quick access

### Key Features

| Feature | How to Use | Best For |
|---------|-----------|---------|
| Full page capture | Click extension icon | Reading docs with full context |
| Highlight + Ask | Select text → right-click → "Ask Claude" | Instant in-page questions |
| GitHub integration | Works natively on github.com | PR review, issue context |
| Notion/Linear/Jira | Works natively | Copy ticket context into Claude |

### Browser Extension Workflow Examples

**Example 1 — Review Avalanche documentation:**
1. Open docs.avax.network
2. Click Claude extension icon
3. Ask: "How do I configure a custom subnet with Snowman consensus? Extract the key parameters I need for Raw Essentials."
4. Claude reads the full page and answers with only what's relevant

**Example 2 — GitHub PR review:**
1. Open a Pull Request on github.com
2. Click Claude extension icon
3. Ask: "Review the Solidity changes in this PR for reentrancy risks and missing access controls"
4. Claude analyses the full diff with context

**Example 3 — Understanding Stack Overflow answer:**
1. Find a Stack Overflow answer about UUPS proxies
2. Highlight the confusing part
3. Right-click → "Ask Claude: Explain this in the context of OpenZeppelin upgradeable contracts"

---

## Cursor / Windsurf Notes

If using Cursor or Windsurf instead of VS Code:
- Claude is available as the AI backend in both IDEs
- Key features: inline diff view, automatic file context, terminal integration, multi-file edit
- The same prompt quality principles apply regardless of IDE wrapper
- Cursor's "Composer" mode ≈ Claude Code's plan mode

---

## Exercise Summary

Both extensions were installed and tested:
- ✅ VS Code extension: used for Solidity error explanation in GoldPool.sol
- ✅ Browser extension: used to analyse Avalanche Evergreen Subnet documentation
- ✅ Inline edit tested: fixed a TypeScript DTO type error directly in editor
- ✅ GitHub integration tested: reviewed a smart contract PR with full context

---

## Key Takeaway

Extensions bring Claude into your existing workflow without switching context. The VS Code extension is particularly valuable during active development sessions — you never have to leave your editor to ask Claude about the code you're looking at. The browser extension is most valuable when researching external documentation (Avalanche, OpenZeppelin, NestJS).
