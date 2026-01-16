# JishouZ Platform

## Overview
This is a modern Japanese language learning platform featuring "Layered Glassmorphism" design and N2 analysis capabilities.

### Structures
*   **`frontend/`**: Next.js 16 Web Application (UI)
*   **`backend/`**: FastAPI Server (Analysis Logic)
*   **`start_dev.sh`**: Helper script to run both simultaneously

## Quick Start

1.  **Install Dependencies**:
    ```bash
    # Backend
    pip install fastapi uvicorn pandas fugashi ipadic

    # Frontend
    cd frontend
    npm install
    cd ..
    ```

2.  **Run Application**:
    ```bash
    ./start_dev.sh
    ```
    - Frontend: `http://localhost:3000`
    - Backend API: `http://localhost:8000`

## Features
- **Matn Tahlili**: Analyzes Japanese text for N2 grammar and vocabulary.
- **Glassmorphism UI**: Premium dark mode design.
- **Interactive Reports**: View detailed token analysis.
