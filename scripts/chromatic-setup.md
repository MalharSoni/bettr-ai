# Chromatic Setup Instructions

## Step 1: Create Chromatic Account
1. Go to [chromatic.com](https://chromatic.com)
2. Sign up with your GitHub account
3. Click "Add Project"

## Step 2: Connect Repository
1. Select your `bettr-ai` repository
2. Chromatic will detect it's a Storybook project
3. Copy the project token provided

## Step 3: Add Secret to GitHub
1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Name: `CHROMATIC_PROJECT_TOKEN`
5. Value: Paste the token from Chromatic
6. Click **Add secret**

## Step 4: Test the Integration
1. Create a Pull Request (feat/bootstrap → main)
2. The Chromatic workflow will run automatically
3. Check the PR for Chromatic status checks
4. Visit the Chromatic dashboard to see your component library

## Expected Results
✅ Visual baseline captured for all components
✅ Button, Card, Navbar stories documented
✅ Light/dark theme variants tested
✅ Future PRs will show visual diffs

## Troubleshooting
- If workflow fails: Check the token is correctly added to GitHub Secrets
- If no stories found: Verify Storybook builds locally with `pnpm build-storybook`
- If permission issues: Ensure the token has the correct project scope

## Next Steps
Once Chromatic is working:
1. Any UI changes will trigger visual regression tests
2. Review visual diffs in Chromatic dashboard
3. Approve changes to update the baseline
4. Use Chromatic for design review and component documentation