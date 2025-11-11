#!/bin/bash

# Setup script for Repair Shop Management System
# Usage: ./scripts/setup.sh

set -e

echo "🔧 Setting up Repair Shop Management System..."
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Backend setup
echo -e "${BLUE}📦 Setting up Backend...${NC}"
cd backend

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing dependencies..."
pip install -r requirements.txt

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${GREEN}✓ Please edit backend/.env with your configuration${NC}"
fi

cd ..

# Frontend setup
echo ""
echo -e "${BLUE}📦 Setting up Frontend...${NC}"
cd frontend

echo "Installing dependencies..."
npm install

if [ ! -f ".env.local" ]; then
    echo "Creating .env.local file..."
    cp .env.local.example .env.local
    echo -e "${GREEN}✓ Please edit frontend/.env.local if needed${NC}"
fi

cd ..

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your database configuration"
echo "2. Run: cd backend && source venv/bin/activate && python run.py"
echo "3. In another terminal, run: cd frontend && npm run dev"
echo ""
echo "Visit http://localhost:3000 to see your application!"
