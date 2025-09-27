# GitHub Repository Setup Guide

## Branch Protection Rules

After pushing your repository to GitHub, configure the following branch protection rules for the `main` branch:

### 1. Navigate to Repository Settings
- Go to your repository on GitHub
- Click **Settings** tab
- Select **Branches** from the left sidebar

### 2. Add Branch Protection Rule for `main`
Click **Add rule** and configure:

#### General Settings
- **Branch name pattern**: `main`
- ✅ **Require a pull request before merging**
- ✅ **Require approvals**: 1
- ✅ **Dismiss stale PR approvals when new commits are pushed**
- ✅ **Require review from code owners** (if you have CODEOWNERS file)

#### Status Checks
- ✅ **Require status checks to pass before merging**
- ✅ **Require branches to be up to date before merging**

**Required status checks** (add these as they become available):
- `CI / test`
- `CI / build`
- `CI / lint-and-type-check`
- `Chromatic / chromatic`

#### Additional Settings
- ✅ **Require conversation resolution before merging**
- ✅ **Include administrators** (recommended for team consistency)
- ✅ **Allow force pushes to matching branches** (❌ uncheck this)
- ✅ **Allow deletions** (❌ uncheck this)

## Required Secrets

Add these secrets in **Repository Settings → Secrets and variables → Actions**:

### Chromatic Integration
- `CHROMATIC_PROJECT_TOKEN`: Get from [chromatic.com](https://chromatic.com) after connecting your repo

### Database (if using external services)
- `DATABASE_URL`: PostgreSQL connection string
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key for migrations

### AI Services (when implementing real AI features)
- `OPENAI_API_KEY`: OpenAI API key for GPT models
- `ANTHROPIC_API_KEY`: Anthropic API key for Claude models

## Repository Settings

### General Settings
- ✅ **Allow merge commits**
- ✅ **Allow squash merging** (recommended as default)
- ❌ **Allow rebase merging** (optional, can disable for cleaner history)
- ✅ **Always suggest updating pull request branches**
- ✅ **Allow auto-merge**
- ✅ **Automatically delete head branches**

### Actions Settings
- ✅ **Allow all actions and reusable workflows**
- ✅ **Allow actions created by GitHub**
- ✅ **Allow actions by Marketplace verified creators**

### Pages (if deploying Storybook)
- **Source**: GitHub Actions
- **Custom domain**: (optional) your-storybook.domain.com

## Workflow Status Badges

Add these to your README.md for visibility:

```markdown
[![CI](https://github.com/your-username/bettr-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/bettr-ai/actions/workflows/ci.yml)
[![Chromatic](https://github.com/your-username/bettr-ai/actions/workflows/chromatic.yml/badge.svg)](https://github.com/your-username/bettr-ai/actions/workflows/chromatic.yml)
```

## Team Collaboration

### Code Owners (Optional)
Create `.github/CODEOWNERS`:

```
# Global owners
* @your-username

# UI components require design review
packages/ui/ @design-team @your-username

# Infrastructure changes require DevOps review
infra/ @devops-team @your-username
.github/ @devops-team @your-username

# Database migrations require backend review
infra/migrations/ @backend-team @your-username
```

### Issue Templates
Create `.github/ISSUE_TEMPLATE/` with:
- `bug_report.md`
- `feature_request.md`
- `documentation.md`

## Security

### Dependabot
Enable in **Repository Settings → Security → Dependabot**:
- ✅ **Dependabot alerts**
- ✅ **Dependabot security updates**
- ✅ **Dependabot version updates**

### Security Advisories
- ✅ **Private security advisories**
- ✅ **Automatically enable for vulnerabilities**

## Development Workflow

Once configured, your development flow will be:

1. **Create feature branch**: `git checkout -b feat/new-feature`
2. **Develop and commit**: Pre-commit hooks run lint/format
3. **Push branch**: `git push -u origin feat/new-feature`
4. **Create PR**: GitHub PR template guides review
5. **CI runs**: All status checks must pass
6. **Code review**: At least 1 approval required
7. **Merge**: Squash and merge (deletes branch automatically)

This ensures every change goes through proper review, testing, and visual regression checking before reaching main.