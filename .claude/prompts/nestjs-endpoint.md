# NestJS / Backend Endpoint Prompt Template

## Template

```
Role: You are a senior backend developer building application services for
a regulated trade finance platform with strict audit and compliance requirements.

Context: Raw Essentials backend has 6 application services: IAM & Auth,
KYC Service, Credit Scoring, Document Verification, Trade Management, and
Notifications. Stack: [NestJS / Node.js — specify]. Database: [TypeORM +
Postgres — specify]. Auth: JWT (RS256) with 15-min access tokens, 7-day
refresh. RBAC with 5 roles: Gold Provider, Cash Provider, Trader, Admin,
Compliance Officer. All actions must be audit-logged.

Task: [DESCRIBE THE ENDPOINT OR SERVICE]

Constraints:
- Every API action must emit an audit log event (timestamp, user, action, before/after state)
- Never expose PII in API responses beyond what the requesting role needs
- All financial calculations to 6 decimal places internally, 2 externally
- Input validation using class-validator DTOs
- Follow existing service patterns in src/services/
- Error responses must use standard platform error codes (see errors.enum.ts)
- Rate limiting on all public endpoints

Output Format: [SPECIFY: controller + service + DTO / service only / with tests]
```

## Example Usage

### Trade Approval Endpoint

```
Role: You are a senior backend developer building application services for
a regulated trade finance platform with strict audit and compliance requirements.

Context: Trade Management service (src/services/trade/) handles the trade
lifecycle. Current endpoints in TradeController: POST /trades (create),
GET /trades/:id, GET /trades (list with filters). Uses TradeService,
TradeRepository (TypeORM), and emits events via EventEmitter2. The admin
approves trades from the Admin Console after reviewing credit score, document
verification, and pool capacity.

Task: Add a POST /trades/:id/approve endpoint that:
1. Validates admin has ADMIN role via JwtAuthGuard + RolesGuard
2. Checks trade status is PENDING_REVIEW
3. Accepts ApproveTradeDto: { feeRate (3-5%), milestoneStructure, repaymentSchedule }
4. Verifies pool capacity (trade amount < 20% of Gold Pool for concentration limit)
5. Updates trade status to APPROVED
6. Emits TradeApprovedEvent for downstream processing (NFT minting, escrow)

Constraints:
- Must validate feeRate is between 3.0 and 5.0 (business rule)
- Must check concentration limit: single trade cannot exceed 20% of pool
- Audit log the approval with admin ID, trade ID, terms, and timestamp
- Return 409 if trade is not in PENDING_REVIEW status
- Return 422 if pool capacity insufficient
- Follow existing endpoint patterns in TradeController

Output Format: Controller method + service method + DTO + unit test for the service.
```
