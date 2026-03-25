---
name: JIRA2Implementation
description: Classify pasted JIRA ticket details as document, research, feature, or mixed, then route to the correct delivery skill(s) with deterministic next-step logic.
---

# JIRA2Implementation Skill

Use this skill whenever a user provides JIRA ticket details and needs delivery orchestration.

## Inputs
- Ticket text (title, description, acceptance criteria, labels, dependencies, constraints)
- Optional ticket id (for deterministic folder naming)

## Classification Logic (Deterministic)
Run:

```bash
python3 scripts/classify_ticket.py --ticket-id <TICKET_ID> --input-file <path_to_ticket_text>
```

If `--input-file` is omitted, use stdin.

### Categories
- `document`: primarily asks for authored documentation and communication assets.
- `research`: primarily asks for analysis, investigation, comparison, or recommendation.
- `feature`: primarily asks for runnable software implementation.
- `mixed`: explicitly includes both document/research and implementation outcomes.

## Route Decision
Based on classifier result:
- `document` or `research`:
  - Use `research-doc-generator`
  - Deliver to `deliverables/<ticket_id>/`
- `feature`:
  - Use `feature-implementation-generator`
  - Deliver to `apps/<ticket_id>/`
- `mixed`:
  1. Run `research-doc-generator` first and finish doc/PDF deliverable.
  2. Run `feature-implementation-generator` second.

## Routing Summary Template
Produce this summary before execution:
- Classification: `<class>`
- Confidence: `<score>`
- Primary signals: `<top reasons>`
- Ordered route: `<skills in order>`
- Deliverable paths:
  - `deliverables/<ticket_id>/` (if applicable)
  - `apps/<ticket_id>/` (if applicable)

## Assumptions vs Confirmed Requirements
Always split these explicitly in the routing output:
- `Confirmed requirements`: directly stated in the ticket.
- `Assumptions (MVP)`: inferred defaults required to proceed quickly.
