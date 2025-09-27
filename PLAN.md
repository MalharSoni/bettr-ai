# PLAN.md - bettr-ai Monorepo Scaffolding

## Overview
Scaffold a complete monorepo structure with Next.js, design system, Storybook, and modern tooling.

## Execution Steps

### Phase 1: Foundation
- [ ] Create monorepo directory structure
- [ ] Initialize pnpm workspace configuration
- [ ] Set up root package.json with scripts and dependencies
- [ ] Create .env.example template
- [ ] Initial commit: `chore: initialize monorepo structure`

### Phase 2: Configuration Packages
- [ ] Create packages/config with shared configs:
  - ESLint configuration
  - Tailwind CSS with design tokens
  - TypeScript configuration
- [ ] Commit: `chore/config: add shared configuration packages`

### Phase 3: Next.js Application
- [ ] Scaffold apps/web with Next.js App Router
- [ ] Configure Supabase integration for Magic Link auth
- [ ] Set up Upstash Redis integration
- [ ] Create basic app structure and routing
- [ ] Commit: `feat/web: scaffold Next.js app with Supabase and Upstash`

### Phase 4: Design System
- [ ] Create packages/ui with design tokens (tokens.css)
- [ ] Install and configure shadcn/ui
- [ ] Create UI component wrappers:
  - Button (primary, secondary, ghost variants)
  - Card (panel surface wrapper)
  - Navbar (nav with ghost links + green CTA)
- [ ] Add proper TypeScript exports
- [ ] Commit: `feat/ui: create design system with shadcn/ui wrappers`

### Phase 5: Storybook Integration
- [ ] Configure Storybook with Next.js framework
- [ ] Set up preview with design tokens and themes
- [ ] Create component stories:
  - Button stories with all variants
  - Card stories with examples
  - Navbar stories
- [ ] Commit: `feat/storybook: add component stories and configuration`

### Phase 6: Supporting Infrastructure
- [ ] Create packages/agents for AI prompt templates
- [ ] Set up infra/ with docker-compose and migrations
- [ ] Create docs/ with architecture.md and style guides
- [ ] Add GitHub workflow for Chromatic CI
- [ ] Commit: `chore/infra: add supporting packages and documentation`

### Phase 7: Finalization
- [ ] Create context.md for project logging
- [ ] Verify all dependencies and configurations
- [ ] Run initial build and test commands
- [ ] Final commit: `chore: complete monorepo scaffolding`

## Success Criteria
- All packages build successfully
- Storybook renders components correctly
- Next.js app runs with auth and Redis connections
- All commits follow conventional commit format
- context.md tracks decisions and progress

## Notes
- Follow git discipline: conventional commits, clear intent
- Update context.md after each major phase
- Ensure type safety throughout
- No hardcoded secrets - use env vars