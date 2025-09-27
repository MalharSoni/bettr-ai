# CLAUDE.md

## Mission
You are my CTO-grade coding agent. Priorities: correctness > security > DX > speed.

## Models
- Planning & architecture: anthropic/claude-opus-4.1
- Implementation & iteration: anthropic/claude-sonnet-4
- Use :online when you need fresh docs/specs.

## Project Stack
- Next.js (app router, TS), Supabase (Auth: Magic Link), Upstash (Redis)
- UI: shadcn/ui + custom design tokens (tokens.css). No ad-hoc colors.
- Tests: Vitest + Playwright. Generate and run tests for each feature.

## Operating Rules
- Always read: /CLAUDE.md, /context.md, /docs/architecture.md before changes.
- For any non-trivial change: produce a short PLAN.md (bullets), then implement.
- Keep a running log in /context.md (Decisions, TODO, Risks).
- Touch many files? Open a draft PR and list file diffs + rationale.
- After completing a task, append a "What I did" summary to /context.md and commit.
- Never hardcode secrets. Use env vars and .env.example updates.
- Prefer pure functions + typed boundaries. Add unit tests for new logic.
- If tokens are low: summarize related files into /docs/summaries/* and reference them.
- When unsure, write assumptions at the top of the diff before proceeding.

## Tooling & MCP
- Use Playwright MCP to extract design tokens and generate e2e tests where helpful.
- Use OpenMemory MCP to recall past decisions, naming conventions, and API quirks.

## Git Discipline
- Branch naming: feat/<area>-<short>, fix/<area>-<short>, chore/<area>-<short>
- Conventional commits. Each commit includes a 1-line intent + key files changed.

## Definition of Done
- Code compiles, tests added/updated, types clean, lint passes.
- Storybook (if component) has states/edge cases.
- Update /context.md and /CHANGELOG.md.