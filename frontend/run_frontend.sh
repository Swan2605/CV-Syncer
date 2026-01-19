#!/bin/bash
echo ""
echo "========================================"
echo "  Resume vs JD Analyzer - Frontend Dev"
echo "========================================"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "Error: npm is not installed or not in PATH"
    exit 1
fi

echo "Installing dependencies..."
npm install

echo ""
echo "Starting Vite development server..."
echo "Frontend will run at http://localhost:5173"
echo ""
echo "Make sure the backend server is running at http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
