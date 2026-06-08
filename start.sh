#!/bin/bash

# PM Internship Recommendation Engine - Start Script
# This script starts both frontend and backend servers

echo "🚀 Starting PM Internship Recommendation Engine..."
echo ""

# Check if backend/.env exists
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Warning: backend/.env not found!"
    echo "📝 Creating backend/.env from template..."
    cp backend/.env.example backend/.env
    echo ""
    echo "⚠️  IMPORTANT: Please edit backend/.env and add your SMTP credentials!"
    echo "   File location: backend/.env"
    echo ""
    read -p "Press Enter to continue after updating .env file..."
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    echo "❌ Error: Python is not installed!"
    echo "   Please install Python 3.8+ from https://www.python.org/"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed!"
    echo "   Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Install Python dependencies if needed
if [ ! -d "backend/venv" ]; then
    echo "📦 Setting up Python virtual environment..."
    cd backend
    python3 -m venv venv 2>/dev/null || python -m venv venv
    source venv/bin/activate 2>/dev/null || source venv/Scripts/activate
    pip install -r requirements.txt
    cd ..
    echo "✅ Python dependencies installed!"
    echo ""
fi

# Install Node dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install
    echo "✅ Node.js dependencies installed!"
    echo ""
fi

echo "🎯 Starting servers..."
echo ""
echo "📍 Frontend will be available at: http://localhost:5173"
echo "📍 Backend will be available at: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start backend in background
echo "🐍 Starting Python backend..."
cd backend
source venv/bin/activate 2>/dev/null || source venv/Scripts/activate
python3 main.py 2>/dev/null || python main.py &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 2

# Start frontend in foreground
echo "⚛️  Starting React frontend..."
npm run dev

# When frontend is stopped, also stop backend
kill $BACKEND_PID 2>/dev/null
echo ""
echo "👋 Servers stopped!"
