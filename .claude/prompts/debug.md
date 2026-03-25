# Debug / Fix Prompt Template

## Template

```
Role: You are a senior [language] developer debugging a [type of system]
in a regulated trade finance platform.

Context: [File path and what the module does]. [Relevant dependencies or
connected systems]. [Any recent changes that might be related].

Task: The following [test/error/behavior] is failing:
[PASTE THE EXACT ERROR MESSAGE OR FAILING TEST]

[PASTE THE RELEVANT CODE — include file path and line numbers]

Explain the root cause and provide the minimal fix.

Constraints:
- Fix the root cause, not the symptom
- Do not change [test files / public API / database schema — specify]
- Preserve existing behavior for all other cases
- If the fix requires changes in multiple files, list all of them

Output Format: Root cause explanation (2-3 sentences) + code diff for each file changed.
```

## Example Usage

### Failing Escrow Test

```
Role: You are a senior Solidity developer debugging smart contracts in a
regulated trade finance platform on Avalanche Evergreen Subnet.

Context: EscrowVault.sol (contracts/EscrowVault.sol) locks trade financing
from the pool and releases per milestone. It uses AccessControl +
ReentrancyGuard + Pausable. The release() function was recently updated
to support the 30/40/30 milestone split.

Task: The following test is failing:

Error: VM Exception while processing transaction: reverted with reason
string 'EscrowVault: insufficient balance for milestone'

Test (test/EscrowVault.test.js:87):
  it("should release milestone 2 (40%) correctly", async () => {
    await escrow.lockFunds(tradeId, ethers.parseUnits("200000", 6), GOLD_POOL);
    await escrow.release(tradeId, 1); // 30% = 60,000 ✓
    await escrow.release(tradeId, 2); // 40% = 80,000 ✗ FAILS HERE
  });

Relevant code (contracts/EscrowVault.sol:142-155):
  function release(uint256 tradeId, uint256 milestone) external {
    Trade storage trade = trades[tradeId];
    uint256 amount = trade.totalAmount * milestonePcts[milestone] / 100;
    require(trade.balance >= amount, "EscrowVault: insufficient balance");
    ...
  }

Explain the root cause and provide the minimal fix.

Constraints:
- Do not change the test — the test expectation is correct
- Do not modify the milestone percentages (30/40/30 is a business rule)
- Fix must handle all 3 milestones correctly, not just milestone 2

Output Format: Root cause explanation (2-3 sentences) + code diff.
```

### API Response Bug

```
Role: You are a senior Node.js/TypeScript developer debugging backend services
in a regulated trade finance platform.

Context: The Provider Dashboard (src/portals/provider/Dashboard.tsx) calls
GET /api/providers/:id/portfolio which returns yield data. The API is in
src/services/provider/ProviderController.ts and uses ProviderService to
calculate yield. A user reported their accumulated yield shows $0 despite
having an active deposit for 3 months.

Task: The portfolio endpoint returns:
  { totalDeposited: "500000.00", accumulatedYield: "0.00", projectedAPY: "7.2" }

Expected (based on 3 months at 7.2% APY on $500K):
  { totalDeposited: "500000.00", accumulatedYield: "9000.00", projectedAPY: "7.2" }

Relevant code (src/services/provider/ProviderService.ts:89-102):
  async getPortfolio(providerId: string) {
    const deposits = await this.depositRepo.find({ providerId });
    const yields = await this.yieldRepo.find({ providerId, status: 'DISTRIBUTED' });
    return {
      totalDeposited: deposits.reduce((sum, d) => sum + d.amount, 0),
      accumulatedYield: yields.reduce((sum, y) => sum + y.amount, 0),
      projectedAPY: await this.yieldEngine.getProjectedAPY(providerId),
    };
  }

Constraints:
- Do not change the API response shape (frontend depends on it)
- The YieldDistributor distributes monthly — check if status filtering is correct
- Consider: are yields in PENDING status being excluded?

Output Format: Root cause explanation + code diff for ProviderService.ts only.
```
