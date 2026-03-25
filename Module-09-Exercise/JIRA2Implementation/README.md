# JIRA2Implementation Skills (Codex MVP)

This repository includes a reusable, repo-based skill system for JIRA-driven delivery orchestration.

## What It Provides
- Deterministic ticket classification: `document`, `research`, `feature`, `mixed`
- Routing to focused skills:
  - `JIRA2Implementation`
  - `research-doc-generator`
  - `feature-implementation-generator`
- Markdown-first document generation with optional Mermaid diagrams
- Simple PDF build path via helper script
- Minimal local feature app scaffolding and startup verification

## Files Added
- `AGENTS.md`
- `.agents/skills/JIRA2Implementation/SKILL.md`
- `.agents/skills/research-doc-generator/SKILL.md`
- `.agents/skills/feature-implementation-generator/SKILL.md`
- `scripts/classify_ticket.py`
- `scripts/build_pdf.sh`
- `scripts/verify_app.sh`
- `deliverables/README.md`
- `apps/README.md`
- `examples/research-ticket.md`
- `examples/feature-ticket.md`
- `examples/mixed-ticket.md`

## Quick Local Test

### 1) Classify Tickets

```bash
python3 scripts/classify_ticket.py --ticket-id DATA-201 --input-file examples/research-ticket.md
python3 scripts/classify_ticket.py --ticket-id APP-117 --input-file examples/feature-ticket.md
python3 scripts/classify_ticket.py --ticket-id OPS-88 --input-file examples/mixed-ticket.md
```

Expected:
- `DATA-201` -> `research`
- `APP-117` -> `feature`
- `OPS-88` -> `mixed`

### 2) Build a Sample Research Deliverable
Create `deliverables/DATA-201/report.md`, then run:

```bash
scripts/build_pdf.sh deliverables/DATA-201/report.md deliverables/DATA-201/report.pdf
```

### 3) Verify a Feature App
After creating an app at `apps/APP-117/app.py`:

```bash
scripts/verify_app.sh apps/APP-117
```

## Example Codex Prompts

### JIRA2Implementation -> research-doc-generator
"Use JIRA2Implementation on `examples/research-ticket.md`, then run research-doc-generator and produce `deliverables/DATA-201/report.md` and PDF."

### JIRA2Implementation -> feature-implementation-generator
"Use JIRA2Implementation on `examples/feature-ticket.md`, then run feature-implementation-generator to scaffold `apps/APP-117/` and verify startup."

### JIRA2Implementation -> both (mixed)
"Use JIRA2Implementation on `examples/mixed-ticket.md`. Because it is mixed, run research-doc-generator first, then feature-implementation-generator."

## Manual Setup (If Needed)
- Recommended PDF tool: `pandoc`
- Fallback PDF toolchain: Python `reportlab`
- Startup verification tool: `curl`

MVP principle: keep outputs small, deterministic, and easy to test locally.
