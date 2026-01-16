#!/bin/bash
echo "Starting JishoUz Platform..."

# Start Backend in background
echo "Starting Backend on port 8000..."
uvicorn backend.main:app --reload --port 8000 &
BACKEND_PID=$!

# Start Frontend
echo "Starting Frontend on port 3000..."
cd frontend
npm run dev &
FRONTEND_PID=$!

# Handle shutdown
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT

wait
