# Module 14 — Data Analysis with Claude
**Exercise Documentation | Raw Essentials Platform**

---

## What Claude Can Analyse

| Data Type | Analysis Claude Provides |
|-----------|-------------------------|
| CSV / JSON datasets | Trends, outliers, summaries, statistics |
| Log files | Error pattern detection, frequency analysis, anomaly detection |
| Database query results | Performance bottlenecks, schema design issues |
| API response payloads | Structure validation, missing fields, type inconsistencies |
| Test coverage reports | Untested paths, coverage gaps, risk areas |
| Bundle analysis | Code splitting opportunities, dead code, large dependencies |
| Smart contract events | Transaction patterns, unusual activity, GOAML-reportable anomalies |

---

## Analysis Prompt Patterns

### Pattern 1 — Log Analysis
```bash
cat logs/app.log | claude "Find the top 5 error types, their frequency,
and which service they originates from. Suggest fixes for the top 2."
```

### Pattern 2 — Data Trends
```bash
cat trade-data.csv | claude "Identify the top 3 trends in this trade data.
Flag any anomalies. Suggest what to investigate further."
```

### Pattern 3 — Schema Review
```bash
claude "Review this Prisma schema for normalisation issues,
missing indexes, and N+1 query risks: [paste schema]"
```

### Pattern 4 — Smart Contract Event Analysis
```bash
cat blockchain-events.json | claude "Analyse these GoldPool events for:
unusual LTV patterns, concentration limit violations,
and any transactions that might require GOAML reporting (AML flags)."
```

---

## Exercise 1 — Error Log Analysis for Raw Essentials

### Sample Prompt Applied
```bash
cat server.log | claude "You are analysing logs for the Raw Essentials
trade finance platform. Find:
1. The top 3 error types by frequency
2. Any errors related to KYC verification failures
3. Any errors related to oracle price feed
4. Patterns suggesting a specific service is degraded
Suggest fixes for each."
```

### Result Structure Claude Produces
```
## Top 3 Errors
1. KYC_VERIFICATION_TIMEOUT (47 occurrences) — Shufti Pro API timing out
   Fix: Add retry with exponential backoff, increase timeout to 30s
2. ORACLE_PRICE_STALE (12 occurrences) — LBMA feed not refreshing
   Fix: Alert at 25-min staleness, hard stop at 30-min, add fallback
3. JWT_REFRESH_FAILED (8 occurrences) — Token rotation race condition
   Fix: Add mutex lock on refresh endpoint

## Anomalies Detected
- Spike in ORACLE_PRICE_STALE between 02:00-03:00 UTC — possible LBMA downtime window
- KYC failures concentrated on Provider onboarding flow, not Trader flow
```

---

## Exercise 2 — Test Coverage Gap Analysis

```bash
npx hardhat coverage --reporter json > coverage.json
cat coverage.json | claude "Analyse this test coverage report for the
Raw Essentials smart contracts. Identify:
1. Functions with 0% coverage (critical risk)
2. Functions with < 80% coverage on financial logic
3. The highest-risk untested paths given VARA compliance requirements"
```

### Expected Claude Output
- Lists uncovered EscrowVault edge cases (disputed state, emergency withdrawal)
- Flags YieldDistributor as under-tested
- Prioritises coverage additions by financial risk

---

## Exercise 3 — Trade Data Pattern Analysis

```bash
cat trades.csv | claude "Analyse this Raw Essentials trade data.
Calculate:
- Average deal size by vertical (Food/Mining/Vehicle)
- LTV distribution across all active trades
- Any trades approaching 85% LTV margin call threshold
- Concentration limit analysis (20% per trade rule for Gold Pool)
Flag anything requiring admin attention."
```

---

## Key Takeaway

Claude turns raw data files into actionable insights with a single prompt. For Raw Essentials, this capability is most valuable for: monitoring trade health (LTV trends), detecting AML patterns (unusual transaction volumes), analysing test coverage gaps before audits, and diagnosing production issues from logs. Pipe data directly — don't paste it manually.
