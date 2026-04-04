#!/bin/bash
# Quick Start Script for HealthLedger Frontend

echo "🚀 Starting HealthLedger Frontend..."
echo "---"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed!"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "🎨 Starting development server..."
echo "---"
echo ""
echo "📱 Open your browser and go to: http://localhost:5173"
echo ""
echo "✨ Auto-login with:"
echo "  👤 Patient - patient@healthledger.com"
echo "  🏥 Doctor - doctor@healthledger.com"
echo "  🛡️  Admin - admin@healthledger.com"
echo ""

npm run dev
