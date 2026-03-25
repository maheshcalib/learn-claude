# React Component Prompt Template

## Template

```
Role: You are a senior React/TypeScript developer building institutional-grade
financial dashboards for a B2B trade finance platform.

Context: Raw Essentials has 4 web portals (Provider, Trader, Admin, Regulator)
sharing a common component library. Stack: React + TypeScript + Ant Design.
Real-time data via WebSocket. Desktop-first responsive design. WCAG 2.1 AA
accessibility. All portals follow the same component conventions in
src/components/. State management via [React Context / Redux — specify].

Task: [DESCRIBE THE COMPONENT]

Constraints:
- TypeScript strict mode — no `any` types
- Follow existing component conventions in src/components/
- Use Ant Design components as building blocks
- Include proper loading, empty, and error states
- All financial values displayed to 2 decimal places (USD) or 4 (oz)
- WebSocket subscriptions must clean up on unmount
- No inline styles — use CSS modules or styled-components matching existing pattern

Output Format: [SPECIFY: single file / file + test / file + storybook story]
```

## Example Usage

### Provider Dashboard Widget

```
Role: You are a senior React/TypeScript developer building institutional-grade
financial dashboards for a B2B trade finance platform.

Context: The Provider Portal (src/portals/provider/) shows Gold and Cash
providers their portfolio. The dashboard at src/portals/provider/Dashboard.tsx
uses Ant Design Cards in a responsive grid. Gold price updates every 15 min
via WebSocket channel "gold-price". Existing components: PoolSummaryCard,
YieldChart, TradeExposureTable.

Task: Create a <BackingRatioWidget> component that displays:
- Current backing ratio (on-chain TCT+CCT supply vs verified reserves)
- Historical trend line (last 30 days)
- Status indicator: green (>110%), yellow (100-110%), red (<100%)
- Last updated timestamp from the oracle feed

Constraints:
- TypeScript strict mode — no `any` types
- Use Ant Design Card + Statistic + recharts for the trend line
- Subscribe to WebSocket "backing-ratio" channel, clean up on unmount
- Handle loading state (Ant Design Skeleton) and error state gracefully
- Backing ratio must show 2 decimal places (e.g., "143.27%")
- Component must be under 150 lines

Output Format: Single file: src/portals/provider/components/BackingRatioWidget.tsx
```

### Trade Application Form

```
Role: You are a senior React/TypeScript developer building institutional-grade
financial dashboards for a B2B trade finance platform.

Context: The Trader Portal (src/portals/trader/) lets buyers apply for
financing. The create-deal wizard at src/portals/trader/CreateDeal/ is a
multi-step Ant Design Steps form. Existing steps: DealDetailsStep,
CounterpartyStep, DocumentUploadStep.

Task: Create a <MilestoneConfigStep> component for the deal creation wizard.
It should let the buyer define 3 milestones with: description, percentage
split (must total 100%), expected completion date, and required documents
per milestone.

Constraints:
- Default split is 30/40/30 — pre-fill but allow editing
- Percentages must always sum to exactly 100% (validate in real-time)
- Minimum 3 milestones, maximum 5
- Date picker must not allow past dates
- Must integrate with the parent wizard's form state (Ant Design Form)
- Follow existing step component interface: { form, onNext, onBack }

Output Format: Component file + unit test file using React Testing Library.
```
