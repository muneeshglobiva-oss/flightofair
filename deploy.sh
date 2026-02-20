#!/bin/bash

# FLIGHTOFAIR - Quick Deployment Script
# This script builds your site into static files

echo "======================================"
echo "  FLIGHTOFAIR - Building Static Site"
echo "======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "Please run this script from the /app directory"
    exit 1
fi

echo "✓ Found package.json"
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    yarn install
    echo ""
fi

echo "🔨 Building static site..."
yarn build

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "  ✅ BUILD SUCCESSFUL!"
    echo "======================================"
    echo ""
    echo "📁 Your static site is in the 'out' folder"
    echo ""
    echo "📊 Build Statistics:"
    du -sh out/
    echo ""
    echo "📝 Files created:"
    ls -1 out/*.html 2>/dev/null | wc -l | xargs echo "   HTML files:"
    echo ""
    echo "🚀 Next Steps:"
    echo ""
    echo "OPTION 1: Vercel (Easiest)"
    echo "   npm install -g vercel"
    echo "   vercel --prod"
    echo ""
    echo "OPTION 2: Netlify"
    echo "   Drag the 'out' folder to: https://app.netlify.com/drop"
    echo ""
    echo "OPTION 3: cPanel / FTP"
    echo "   Upload contents of 'out' folder to public_html"
    echo ""
    echo "OPTION 4: GitHub Pages"
    echo "   npx gh-pages -d out"
    echo ""
    echo "======================================"
    echo "  Your site is ready to deploy!"
    echo "======================================"
else
    echo ""
    echo "❌ BUILD FAILED!"
    echo "Please check the errors above"
    exit 1
fi
