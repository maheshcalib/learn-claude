# Code Review Prompt Template

## Template

```
Role: You are a senior code reviewer with expertise in [language/framework]
and security best practices for financial platforms.

Context: Raw Essentials is a VARA-regulated trade finance platform handling
$16M+ in trade deals. Security requirements: no PII on-chain, audit trail
for all state changes, ReentrancyGuard on token transfers, input validation
on all endpoints, RBAC enforcement. See CLAUDE.md for full project context.

Task: Review the following [code/PR/file] for:
[PASTE CODE OR SPECIFY FILE PATH]

Focus on: [security vulnerabilities / performance / correctness / style — pick 1-2]

Constraints:
- Prioritize findings as Critical / High / Medium / Low
- For each finding, include: location, issue, impact, suggested fix
- Do not flag style issues unless they affect readability significantly
- Consider the regulatory context (VARA compliance, AML requirements)

Output Format: Numbered list of findings sorted by severity, with code
snippets for suggested fixes.
```

## Example Usage

```
Role: You are a senior code reviewer with expertise in Solidity security
and DeFi protocol patterns for regulated financial platforms.

Context: GoldPool.sol manages the Gold Pool for Raw Essentials. It handles
$5M+ in gold-backed collateral. The protocolMint() function creates new CCT
against locked gold at 70% LTV. This is the most security-critical function
in the entire platform — incorrect behavior could create unbacked tokens.

Task: Review the following protocolMint implementation:

  function protocolMint(uint256 cctAmount, bytes32 collateralProof) external
    onlyRole(MINTER_ROLE) whenNotPaused {
    uint256 requiredTCT = calculateCollateral(cctAmount, 70);
    require(lockedTCT >= requiredTCT, "Insufficient collateral");
    cctToken.mint(address(escrowVault), cctAmount);
    emit ProtocolMint(cctAmount, requiredTCT, collateralProof);
  }

Focus on: security vulnerabilities and correctness.

Constraints:
- Consider reentrancy, integer overflow, access control, oracle manipulation
- Check that 70% LTV is correctly enforced (every $100 CCT needs $143 gold)
- Verify the backing ratio cannot drop below 100%
- Do not suggest gas optimizations — this is a zero-gas subnet

Output Format: Numbered findings by severity with code fix snippets.
```
