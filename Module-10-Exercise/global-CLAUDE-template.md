# Global CLAUDE.md Template
**File location: ~/.claude/CLAUDE.md**
**Scope: All projects on this machine**

---

# Mahesh — Personal AI Developer Preferences

## My Role
Senior developer at Calibraint Technologies working primarily on blockchain/Web3 projects with NestJS backends and React frontends.

## Code Style Preferences
- Always use TypeScript strict mode
- Prefer explicit return types on all functions
- Use async/await over raw Promises
- Prefer descriptive variable names over short ones
- Always add JSDoc comments on public functions
- Use early returns to avoid deep nesting

## Communication Style
- Be concise — I prefer code over explanation
- Skip disclaimers and caveats unless they're critical
- If you're unsure, say so rather than guessing
- When I ask for a fix, return only the changed function/file, not the whole codebase
- Bullet points for lists, not numbered unless order matters

## Default Behaviours
- Default model: claude-sonnet-4
- Always use plan mode for tasks touching 3+ files
- Never use any TypeScript type
- Prefer functional components in React (no class components)
- Always include error handling in async functions

## Things I Always Want
- Unit tests suggested when I write new functions
- Security implications flagged when touching auth or financial code
- Performance implications noted for database queries
- VARA compliance reminder when handling user data in Raw Essentials

## Things I Never Want
- Rewriting working code to "improve style" unless I ask
- Changing public API signatures without permission
- Adding console.log to production code
- Using deprecated APIs without flagging them

## Favourite Prompt Patterns
When I say "fix this" — fix only the broken part, return the minimal change
When I say "explain this" — use analogies, be brief
When I say "review this" — use /review-pr format (Critical/High/Medium/Low)
When I say "write tests" — use /write-tests format

## Technology Stack (Cross-Project)
- Backend: NestJS, TypeORM, PostgreSQL, Redis
- Frontend: React 18, TypeScript, TailwindCSS, AntD
- Blockchain: Solidity, Hardhat, ethers.js, OpenZeppelin
- Testing: Jest, React Testing Library, Hardhat test
- DevOps: Docker, AWS, GitHub Actions
