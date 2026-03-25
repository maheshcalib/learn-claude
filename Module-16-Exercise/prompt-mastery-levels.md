# Module 16 — Levelling Up Prompting
**Exercise Documentation | Raw Essentials Platform**

---

## The 5 Levels of Prompt Mastery

| Level | Characteristic | Raw Essentials Example |
|-------|----------------|----------------------|
| Level 1 | Vague requests | "Fix my code" |
| Level 2 | Task description | "Fix the login bug" |
| Level 3 | Contextualised task | "Fix the JWT validation in auth.service.ts:validateToken() — it's returning 401 when credentials are correct" |
| Level 4 | Constrained + formatted | Level 3 + "Do not change the token expiry logic. Return only the changed function." |
| Level 5 | Role + chain-of-thought + output spec | Full 5-part formula with examples, step-by-step reasoning request, and exact output format |

---

## Advanced Techniques Applied

### Technique 1 — Few-Shot Examples

Show Claude 2–3 examples of what you want before asking for the real thing.

```
"Write a NestJS DTO for TradeApprovalRequest following these existing examples:

Example 1 (InvoiceDto):
export class InvoiceDto {
  @IsString() @IsNotEmpty() tradeId: string;
  @IsNumber() @Min(0) amount: number;
}

Example 2 (KycSubmissionDto):
export class KycSubmissionDto {
  @IsString() @IsNotEmpty() userId: string;
  @IsEnum(DocumentType) documentType: DocumentType;
}

Now write TradeApprovalDto with: tradeId, approvedBy, milestoneIndex (0-2), notes (optional)."
```

### Technique 2 — Chain-of-Thought

Add "Think step by step before answering" for complex problems.

```
"You are reviewing GoldPool.sol for reentrancy vulnerabilities.
Think step by step:
1. Identify all external calls
2. Check state update order relative to each call
3. Assess reentrancy risk for each
Then produce your findings."
```

### Technique 3 — Self-Critique

Ask Claude to review its own output.

```
"Here is a function you wrote earlier: [paste code]
Review it critically. What could you have done better?
Then produce an improved version."
```

### Technique 4 — Negative Examples

Tell Claude what the output should NOT look like.

```
"Generate a model selection cheat sheet.
Do NOT use generic examples like 'complex tasks use Opus'.
Use specific Raw Essentials tasks (lockCollateral, trade approval, dashboard rendering).
Do NOT include Haiku unless the task is genuinely high-volume batch processing."
```

### Technique 5 — XML Tags for Complex Prompts

Use XML-style tags for highly structured prompts on complex tasks.

```
<context>
You are working on Raw Essentials, a VARA-regulated blockchain trade finance platform.
Key constraints: no PII on-chain, 70% LTV max, audit trail required on all state changes.
</context>

<task>
Design the CashPool.sol smart contract for Phase 2.
The Cash Pool accepts direct CCT deposits (not gold-backed).
It must be completely independent from GoldPool.sol.
</task>

<constraints>
- Zero changes to GoldPool.sol or any existing contracts
- Must use same ERC-20 LP token pattern as GoldPool
- Must emit events for every state change
- Must support UUPS upgradeability
</constraints>

<output_format>
1. Contract interface (function signatures only)
2. State variables
3. Key design decisions with rationale
4. Full Solidity implementation
</output_format>
```

---

## Exercise: Prompt Level Assessment

### Before (Level 2 prompt I used to write):
```
"Add a feature to track LTV in GoldPool"
```

### After (Level 5 prompt):
```
You are a senior Solidity developer specialising in DeFi collateral management.

Context: GoldPool.sol in the Raw Essentials platform manages TCT (gold-backed tokens)
as collateral for CCT minting. The contract uses OpenZeppelin AccessControl +
ReentrancyGuard + UUPSUpgradeable. LBMA oracle updates every 15 minutes.

Task: Add real-time LTV monitoring with two thresholds:
- 85% LTV: emit MarginCallTriggered(address indexed provider, uint256 currentLTV)
           call INotificationService.sendMarginCallAlert(provider)
- 95% LTV: emit AutoLiquidationTriggered(address indexed provider, uint256 currentLTV)
           call internal _initiateAutoLiquidation(provider)

Constraints:
- Do not change any existing function signatures
- Do not modify the 70% LTV minting cap (separate concern)
- The check must happen at the end of deposit() after state updates
- Use basis points (8500, 9500) for threshold constants
- Add both thresholds as immutable constants at the top of the contract

Output format:
1. The two constant declarations
2. The internal _checkLTV() function
3. The single-line addition to deposit() that calls _checkLTV()
4. The two new events
Do not return the full contract — return only these 4 additions.
```

**Quality difference:** Level 2 prompt produces guesswork. Level 5 prompt produces exactly the 4 code additions needed, correctly placed, matching the existing contract patterns.

---

## Key Takeaway

Moving from Level 2 to Level 5 prompting is the fastest way to eliminate the "Claude misunderstood me" problem. The investment is ~2 extra minutes per complex prompt in exchange for getting a production-quality result on the first attempt rather than after 3–4 clarifying turns.
