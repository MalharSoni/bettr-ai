#!/bin/bash

# GitHub Setup Script for bettr-ai
# This script helps you push the repository and provides setup instructions

set -e

echo "🚀 bettr-ai GitHub Setup Helper"
echo "================================"

# Check if git remote already exists
if git remote get-url origin >/dev/null 2>&1; then
    echo "✅ Git remote 'origin' already exists"
    git remote -v
else
    echo "❌ No git remote found"
    echo ""
    echo "Please create a new repository on GitHub and run:"
    echo "git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo ""
    read -p "Enter your GitHub repository URL: " repo_url

    if [ -n "$repo_url" ]; then
        git remote add origin "$repo_url"
        echo "✅ Added remote origin: $repo_url"
    else
        echo "❌ No URL provided. Please add remote manually."
        exit 1
    fi
fi

echo ""
echo "📤 Pushing branches to GitHub..."

# Push main branch
echo "Pushing main branch..."
git push -u origin main

# Push feature branch
echo "Pushing feat/bootstrap branch..."
git push -u origin feat/bootstrap

echo ""
echo "✅ Repository pushed successfully!"
echo ""
echo "🔧 Next steps:"
echo "1. Go to your GitHub repository"
echo "2. Create a Pull Request: feat/bootstrap → main"
echo "3. Set up Chromatic (get token from https://chromatic.com)"
echo "4. Add CHROMATIC_PROJECT_TOKEN to GitHub Secrets"
echo "5. Configure branch protection (see docs/github-setup.md)"
echo ""
echo "📖 Detailed setup instructions: docs/github-setup.md"