#!/usr/bin/env bash
set -euo pipefail

echo "Bootstrapping Sleeper Stream Scribe development environment..."

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js is not installed. Use nvm with .nvmrc first."
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "Error: npm is not installed."
  exit 1
fi

echo "Using Node $(node -v)"
echo "Using npm $(npm -v)"

npm ci

if [ ! -f ".env.local" ] && [ -f ".env.example" ]; then
  cp ".env.example" ".env.local"
  echo "Created .env.local from .env.example (edit if backend URL is available)."
fi

echo "Verifying setup with test run..."
npm run test -- --run

echo "Setup complete. Start development server with: npm run dev"
