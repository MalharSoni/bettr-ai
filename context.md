# Project Context & Decision Log

## Project Overview
**bettr-ai** - A modern AI-powered application with a comprehensive design system, built as a monorepo using Next.js, Supabase, and Upstash.

---

## Recent Decisions

### 2025-01-26 - GitHub Repository Launch
**Decision**: Successfully pushed repository to GitHub and set up complete CI/CD pipeline
**Rationale**:
- Enables visual regression testing with Chromatic
- Establishes branch protection and review process
- Provides foundation for team collaboration and deployment

**Key Components**:
- Repository: https://github.com/MalharSoni/bettr-ai
- Bootstrap branch ready for PR: feat/bootstrap → main
- Complete auth system with Magic Link + rate limiting
- AI Shopping Assistant demo showcasing capabilities
- Full DevOps pipeline with pre-commit hooks and security auditing

### 2025-01-26 - Repository Discipline Setup
**Decision**: Added GitHub PR template and CHANGELOG.md for project tracking
**Rationale**:
- Ensures consistent PR review process with comprehensive checklists
- Provides release tracking and change documentation
- Establishes governance standards for team collaboration

### 2025-01-26 - Initial Monorepo Scaffolding
**Decision**: Created comprehensive monorepo structure with all major components
**Rationale**:
- Follows CLAUDE.md governance rules for CTO-grade development
- Establishes solid foundation for rapid feature development
- Implements modern best practices from the start

**Key Components Created**:
- ✅ Root monorepo configuration (pnpm workspaces, Turbo)
- ✅ Next.js web application with App Router
- ✅ Design system package with shadcn/ui wrappers
- ✅ Shared configuration packages (ESLint, Tailwind, TypeScript)
- ✅ AI agents package with prompt templates
- ✅ Infrastructure setup (Docker, migrations, scripts)
- ✅ Documentation (architecture, style guide)
- ✅ Storybook configuration with component stories
- ✅ GitHub workflows (CI, Chromatic)

---

## Architecture Decisions

### Tech Stack Selection
- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + custom design tokens
- **Components**: shadcn/ui + custom wrappers
- **Auth**: Supabase (Magic Link)
- **Database**: PostgreSQL (via Supabase)
- **Cache**: Redis (via Upstash)
- **AI**: OpenAI/Claude APIs
- **Tooling**: pnpm, Turbo, Storybook, Playwright, Vitest

### Design System Approach
- **Token-based design** with CSS custom properties
- **Component composition** over inheritance
- **Mobile-first responsive** design
- **Dark mode support** built-in
- **Accessibility compliance** (WCAG 2.1)

### Monorepo Structure
```
bettr-ai/
├── apps/web/           # Next.js application
├── packages/ui/        # Design system
├── packages/config/    # Shared configurations
├── packages/agents/    # AI prompt templates
├── infra/             # Infrastructure & deployment
├── docs/              # Documentation
└── .storybook/        # Component documentation
```

---

## Current TODO

### Immediate Tasks
- [ ] Install dependencies and verify builds
- [ ] Set up environment variables
- [ ] Initialize database migrations
- [ ] Configure Chromatic project token
- [ ] Test Storybook component rendering
- [ ] Verify CI/CD pipeline functionality

### Next Sprint
- [ ] Implement user authentication flow
- [ ] Create conversation management system
- [ ] Develop AI agent interface
- [ ] Add prompt template editor
- [ ] Build user dashboard
- [ ] Implement usage analytics

---

## Known Risks & Mitigations

### Technical Risks
1. **Dependency Management**: Complex monorepo dependencies
   - *Mitigation*: Strict pnpm workspace configuration, clear dependency boundaries

2. **Build Performance**: Large monorepo build times
   - *Mitigation*: Turbo caching, incremental builds, selective CI runs

3. **Type Safety**: Cross-package TypeScript complexity
   - *Mitigation*: Shared config packages, strict tsconfig inheritance

### Business Risks
1. **Feature Scope**: Over-engineering initial release
   - *Mitigation*: MVP-first approach, iterative development

2. **Performance**: AI API costs and latency
   - *Mitigation*: Redis caching, request batching, usage monitoring

---

## Development Standards

### Code Quality
- **TypeScript strict mode** enabled
- **ESLint + Prettier** for consistent formatting
- **Unit tests** for business logic
- **E2E tests** for critical user flows
- **Visual regression testing** via Chromatic

### Git Workflow
- **Branch naming**: `feat/area-description`, `fix/area-description`
- **Conventional commits**: Clear intent + affected files
- **PR requirements**: Tests passing, code review, visual review

### Security Standards
- **No hardcoded secrets** (env vars only)
- **Row-level security** for data access
- **Input validation** on all user inputs
- **HTTPS only** in production

---

## Integration Points

### External Services
- **Supabase**: Authentication, database, real-time features
- **Upstash**: Redis caching, session storage
- **OpenAI/Claude**: AI model inference
- **Chromatic**: Visual testing and component documentation
- **Vercel**: Web application deployment

### Internal APIs
- **Auth API**: User management, session handling
- **Conversation API**: Chat history, AI interactions
- **Template API**: Prompt management, agent configuration
- **Analytics API**: Usage tracking, performance metrics

---

## Performance Targets

### Core Web Vitals
- **LCP**: < 2.5s (First contentful paint)
- **FID**: < 100ms (First input delay)
- **CLS**: < 0.1 (Cumulative layout shift)

### API Performance
- **Authentication**: < 200ms response time
- **AI Generation**: < 5s for standard prompts
- **Database queries**: < 100ms for user data
- **Cache hit ratio**: > 90% for frequent requests

---

## Monitoring & Observability

### Metrics to Track
- **User engagement**: DAU, session duration, feature usage
- **System performance**: Response times, error rates, uptime
- **AI usage**: Token consumption, model performance, costs
- **Business metrics**: User conversion, feature adoption

### Error Handling
- **Client-side**: Error boundaries, user-friendly messages
- **Server-side**: Structured logging, alert thresholds
- **AI services**: Fallback models, graceful degradation

---

## Next Review Date
**Target**: After initial deployment and user feedback
**Focus**: Architecture refinements, performance optimizations, feature prioritization

---

*This document will be updated after each major milestone or architectural decision.*