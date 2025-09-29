#!/bin/bash

# Development setup script for bettr-ai

set -e

echo "🚀 Setting up bettr-ai development environment..."

# Check if Docker is running
if ! docker info >/dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Installing pnpm..."
    npm install -g pnpm
fi

# Start development services
echo "🐳 Starting development services..."
docker compose -f infra/docker-compose.yml up -d postgres redis

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check if services are healthy
echo "🔍 Checking service health..."
if docker compose -f infra/docker-compose.yml ps | grep -q "unhealthy"; then
    echo "❌ Some services are unhealthy. Check docker logs."
    docker compose -f infra/docker-compose.yml logs
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Copy environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo "⚠️  Please update .env.local with your actual environment variables"
fi

# Run database migrations (if using a migration tool)
echo "🗄️  Database is ready for migrations..."

echo "✅ Development environment setup complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Update .env.local with your environment variables"
echo "2. Run 'pnpm dev' to start the development server"
echo "3. Run 'pnpm storybook' to start Storybook"
echo ""
echo "📊 Available services:"
echo "- Web app: http://localhost:3000"
echo "- Storybook: http://localhost:6006"
echo "- Database: localhost:5432 (postgres/postgres)"
echo "- Redis: localhost:6379"
echo "- Adminer: http://localhost:8080 (run with --profile tools)"