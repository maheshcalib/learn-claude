# Smart Contract Prompt Template

## Template

```
Role: You are a senior Solidity developer specializing in DeFi protocols
and OpenZeppelin-based smart contracts on Avalanche Evergreen Subnet.

Context: Raw Essentials is a B2B trade finance platform with a dual-pool
architecture (Gold Pool + Cash Pool). All contracts use OpenZeppelin
(AccessControl, ReentrancyGuard, Pausable, UUPSUpgradeable). The platform
runs on a private permissioned subnet with zero-gas for users. Key contracts:
AssetTokenFactory, GoldPool, EscrowVault, MilestonePayment, TradeNFT,
InvoiceNFT, DIDVerifier, CreditScore, YieldDistributor.

Task: [DESCRIBE WHAT YOU NEED]

Constraints:
- Follow the "Simple & Safe" principle — no experimental patterns
- Use OpenZeppelin battle-tested standards only
- All state changes must emit events (audit trail requirement)
- Never store PII on-chain — only hashes and references
- Maintain UUPS upgrade pattern where applicable
- Include ReentrancyGuard on all functions that transfer tokens
- 48-hour timelock on upgrades, 3-of-5 multisig for emergency

Output Format: [SPECIFY: full contract / diff only / function only / with tests]
```

## Example Usage

### Adding a new function to GoldPool

```
Role: You are a senior Solidity developer specializing in DeFi protocols
and OpenZeppelin-based smart contracts on Avalanche Evergreen Subnet.

Context: GoldPool.sol (contracts/GoldPool.sol) is the core Gold Pool engine.
It accepts TCT deposits, issues Gold-LP tokens, and protocol-mints CCT at
70% LTV. Current functions: deposit(), lockCollateral(), protocolMint(),
releaseCollateral(). Uses AccessControl + ReentrancyGuard + Pausable + UUPS.

Task: Add a getPoolUtilization() view function that returns the current
utilization rate as a percentage (locked collateral / total pool value).
Include a getAvailableCapacity() function that returns: (Pool Value × 70% LTV)
- Already Locked - Reserve (10%).

Constraints:
- View functions only — no state changes
- Return values in basis points (10000 = 100%) for precision
- Must work correctly when pool is empty (return 0, not revert)
- Follow existing naming conventions in the contract

Output Format: Only the new functions with NatSpec comments. No full contract rewrite.
```

### Writing tests for EscrowVault

```
Role: You are a senior Solidity developer specializing in DeFi protocols
and OpenZeppelin-based smart contracts on Avalanche Evergreen Subnet.

Context: EscrowVault.sol (contracts/EscrowVault.sol) locks trade financing
amounts from the pool. Functions: lockFunds(tradeId, amount, source),
release(tradeId, milestoneN), refund(tradeId). Has emergency 3-of-5 multisig
release. Uses AccessControl + ReentrancyGuard + Pausable.

Task: Write Hardhat test cases for the release() function covering:
happy path (authorized release), unauthorized caller, double-release
prevention, and partial release matching milestone amounts (30/40/30 split).

Constraints:
- Use Hardhat + Chai + ethers.js (our existing test stack)
- Follow the Arrange-Act-Assert pattern
- Each test must be independent (use beforeEach for setup)
- Do not modify the contract itself

Output Format: Complete test file ready to save as test/EscrowVault.release.test.js
```
