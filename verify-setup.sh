#!/bin/bash
# Xandeum Analytics Platform - Setup Verification Script

echo "🔍 Xandeum pNode Analytics - Setup Verification"
echo "================================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  Node.js: $NODE_VERSION"
else
    echo "  ❌ Node.js not found"
    exit 1
fi

# Check npm
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  npm: $NPM_VERSION"
else
    echo "  ❌ npm not found"
    exit 1
fi

# Check project files
echo ""
echo "✓ Checking project files..."

files=(
    "src/App.tsx"
    "src/main.tsx"
    "src/components/Header.tsx"
    "src/components/PNodesTable.tsx"
    "src/components/StatsDashboard.tsx"
    "src/components/SearchAndFilter.tsx"
    "src/hooks/usePNodes.ts"
    "src/services/xandeumRpc.ts"
    "src/types/index.ts"
    "src/utils/formatting.ts"
    "package.json"
    "tsconfig.json"
    "vite.config.ts"
    "tailwind.config.js"
    "README.md"
    "QUICKSTART.md"
    "DEPLOYMENT.md"
    "ARCHITECTURE.md"
    "CONTRIBUTING.md"
)

missing_files=0
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ❌ $file (MISSING)"
        missing_files=$((missing_files + 1))
    fi
done

if [ $missing_files -eq 0 ]; then
    echo "  All files present!"
fi

# Check dependencies
echo ""
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    DEPS_COUNT=$(ls -1 node_modules | wc -l)
    echo "  Dependencies installed: $DEPS_COUNT packages"
else
    echo "  ❌ node_modules not found"
    echo "  Run: npm install"
fi

# Check build
echo ""
echo "✓ Checking build artifacts..."
if [ -d "dist" ]; then
    BUILD_SIZE=$(du -sh dist | cut -f1)
    echo "  Production build exists: $BUILD_SIZE"
else
    echo "  ℹ Production build not yet created"
    echo "  Run: npm run build"
fi

# Summary
echo ""
echo "================================================"
echo "✅ Setup verification complete!"
echo ""
echo "📋 Next steps:"
echo "  1. npm run dev     # Start development server"
echo "  2. Open http://localhost:5173"
echo "  3. View pNode analytics dashboard"
echo ""
echo "🚀 Deployment options:"
echo "  • npm run build    # Create production build"
echo "  • docker build .   # Build Docker image"
echo "  • Push to GitHub & deploy to Vercel"
echo ""
echo "📖 Documentation:"
echo "  • README.md        - Full documentation"
echo "  • QUICKSTART.md    - Quick setup guide"
echo "  • DEPLOYMENT.md    - Deployment options"
echo "  • ARCHITECTURE.md  - System design"
echo "  • CONTRIBUTING.md  - Development guide"
echo ""
