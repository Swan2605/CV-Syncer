#!/bin/bash
echo ""
echo "========================================"
echo "  Resume vs JD Analyzer - Backend Server"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo "Error: Python is not installed or not in PATH"
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
pip install -r requirements.txt

echo ""
echo "Starting Flask backend server..."
echo "Server will run at http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python app.py
