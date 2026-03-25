# Module 12 — MCP: Model Context Protocol
**Exercise Documentation | Raw Essentials Platform**

---

## What Is MCP

Model Context Protocol (MCP) is an open standard that lets Claude connect to external tools, APIs, and data sources. Instead of copy-pasting Jira tickets or database schemas into Claude, MCP servers give Claude **live read/write access to your toolchain**.

---

## Useful MCP Servers for Calibraint

| MCP Server | What Claude Gets Access To |
|------------|---------------------------|
| Atlassian / Jira | Read tickets, update status, add comments, fetch sprint data |
| GitHub | Read PRs, issues, commit history, create branches, post reviews |
| Notion | Read/write team docs, project wikis, meeting notes |
| Linear | Engineering task management, cycle planning |
| Figma | Design specs, component details, design tokens |
| PostgreSQL | Live database schema, read query results (read-only for safety) |
| File System | Project files beyond current directory |

---

## Configuration

MCP servers are configured in `.claude/mcp.json` (see `mcp.json` in this folder). Save actual credentials as environment variables — never hardcode them.

```bash
# Set environment variables (add to ~/.bashrc or ~/.zshrc)
export JIRA_API_TOKEN="your-jira-api-token"
export JIRA_USER_EMAIL="mahesh@calibraint.com"
export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_your_token"
export DATABASE_URL="postgresql://user:pass@localhost:5432/raw_essentials"
```

---

## Exercise 1 — Jira MCP Workflow

### Without MCP (old way):
1. Open browser → Jira → find ticket RE-142
2. Copy ticket description
3. Open Claude
4. Paste description + explain the codebase context
5. Ask for implementation plan

### With Jira MCP (new way):
```bash
# In Claude Code interactive mode
> Fetch Jira ticket RE-142 and create a detailed implementation plan for the Raw Essentials codebase
```
Claude reads the ticket directly, sees the acceptance criteria, linked issues, and reporter comments — all in one step.

**Time saved:** ~10 minutes per ticket × 5 tickets/day = 50 minutes/day

---

## Exercise 2 — GitHub MCP Workflow

```bash
# Claude reads PR context directly
> Review PR #47 in the raw-essentials repo. Focus on the smart contract changes.

# Claude creates a branch
> Create a new branch feature/cash-pool-integration from develop

# Claude posts a review comment
> Post a review comment on PR #47 line 85: "This function is missing ReentrancyGuard"
```

---

## Exercise 3 — PostgreSQL MCP (Read-Only)

```bash
# Claude reads the actual schema
> Show me the current database schema for the trades table and suggest any missing indexes

# Claude analyses query performance
> This query is slow: [paste query]. Analyse the schema and suggest indexes.
```

**Safety:** The mcp.json configures PostgreSQL as read-only (`"POSTGRES_READ_ONLY": "true"`) — Claude can read but never write to production data.

---

## MCP Security Best Practices

1. **Never commit mcp.json with real credentials** — use environment variable references like `${JIRA_API_TOKEN}`
2. **Use read-only mode** for database MCP servers in production environments
3. **Scope tokens minimally** — Jira read-only scope, GitHub repo-specific tokens
4. **Add mcp.json to .gitignore** if it contains any real values

```bash
# Add to .gitignore
echo ".claude/mcp.json" >> .gitignore
# But commit the template
cp .claude/mcp.json .claude/mcp.json.template
# Replace real values with ${ENV_VAR} placeholders in template
```

---

## Key Takeaway

MCP is what transforms Claude from a code assistant into a genuine development platform integration. When Claude can directly read your Jira tickets, GitHub PRs, and database schema, the quality of its output dramatically improves — it has the same context you have, without the copy-paste overhead.
