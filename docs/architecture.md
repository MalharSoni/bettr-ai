# Architecture Documentation

## Overview

bettr-ai is a modern monorepo application built with Next.js, featuring a design system, AI agents, and comprehensive tooling for development and deployment.

## System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Web    │    │   Supabase      │    │   Upstash       │
│   (Next.js)     │◄──►│   (Auth + DB)   │    │   (Redis)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   AI Services   │
                    │ (OpenAI/Claude) │
                    └─────────────────┘
```

### Application Layers

1. **Presentation Layer** (`apps/web`)
   - Next.js 14 with App Router
   - React Server Components
   - Client-side interactivity
   - Design system integration

2. **Design System** (`packages/ui`)
   - shadcn/ui components
   - Custom design tokens
   - Storybook documentation
   - TypeScript definitions

3. **Business Logic** (`packages/agents`)
   - AI prompt templates
   - Agent configurations
   - Conversation management
   - Template interpolation

4. **Infrastructure** (`infra/`)
   - Docker containers
   - Database migrations
   - Development tooling
   - Deployment configurations

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom tokens
- **Components**: shadcn/ui + custom wrappers
- **State Management**: React Server Components + Client state

### Backend Services
- **Authentication**: Supabase Auth (Magic Link)
- **Database**: PostgreSQL (via Supabase)
- **Cache**: Redis (via Upstash)
- **AI**: OpenAI GPT / Anthropic Claude APIs

### Development Tools
- **Package Manager**: pnpm
- **Build System**: Turbo
- **Documentation**: Storybook
- **Testing**: Vitest + Playwright
- **CI/CD**: GitHub Actions
- **Design QA**: Chromatic

## Data Architecture

### Database Schema

```sql
users (Supabase Auth extended)
├── profiles (user preferences, bio)
├── conversations (AI chat sessions)
│   └── messages (individual chat messages)
├── prompt_templates (reusable AI prompts)
└── usage_metrics (tracking and analytics)
```

### Data Flow

1. **Authentication**: Supabase Magic Link → JWT → RLS policies
2. **Conversations**: User → AI Agent → LLM API → Response
3. **Caching**: Redis for session data, API responses, user preferences
4. **Analytics**: Usage metrics for feature tracking

## Security Architecture

### Authentication & Authorization
- **Magic Link Authentication** via Supabase
- **Row Level Security (RLS)** for data isolation
- **JWT tokens** for API authentication
- **Role-based access control** for admin features

### Data Protection
- **Environment variables** for secrets
- **HTTPS only** in production
- **Input validation** on all user inputs
- **SQL injection protection** via Supabase client

## Performance Strategy

### Optimization Techniques
- **Server-side rendering** with Next.js App Router
- **Static generation** for public pages
- **Code splitting** by route and component
- **Image optimization** with Next.js Image component
- **Redis caching** for expensive operations

### Monitoring
- **Core Web Vitals** tracking
- **Error monitoring** via error boundaries
- **Performance metrics** collection
- **User analytics** for feature usage

## Deployment Architecture

### Development Environment
- **Local development** with Docker Compose
- **Hot reloading** for rapid iteration
- **Storybook** for component development
- **Database migrations** for schema changes

### Production Environment
- **Vercel deployment** for web application
- **Supabase** for managed database/auth
- **Upstash** for managed Redis
- **CDN** for static asset delivery

## Scalability Considerations

### Horizontal Scaling
- **Stateless application** design
- **Database connection pooling**
- **Redis session storage**
- **API rate limiting**

### Vertical Scaling
- **Resource monitoring**
- **Performance profiling**
- **Database query optimization**
- **Caching strategies**

## Module Dependencies

```
apps/web
├── @bettr-ai/ui (design system)
├── @bettr-ai/agents (AI logic)
└── @bettr-ai/config (shared configs)

packages/ui
├── @bettr-ai/config (build configs)
└── shadcn/ui (component library)

packages/agents
└── @bettr-ai/config (TypeScript configs)

packages/config
└── (shared configurations)
```

## Development Workflow

1. **Feature Development**
   - Create feature branch
   - Develop components in Storybook
   - Implement business logic
   - Add integration tests

2. **Quality Assurance**
   - Automated tests (unit + e2e)
   - Visual regression testing (Chromatic)
   - Code review process
   - Performance benchmarks

3. **Deployment**
   - Preview deployments for PRs
   - Automated database migrations
   - Zero-downtime deployments
   - Rollback capabilities

## Future Architecture Goals

- **Microservices migration** for AI processing
- **Event-driven architecture** for real-time features
- **Multi-tenant support** for enterprise customers
- **API versioning** for backward compatibility