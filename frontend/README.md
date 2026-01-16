# JishouZ Frontend - Antigravity Edition

This is the new "Professional Web App" frontend for JishouZ, built with the Antigravity Design System logic.

## Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 (Glassmorphism, Neon Theme)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Components**: Radix UI + Custom Shadcn-like components

## Key Features Implemented
1.  **Dashboard "Matn Tahlili"**:
    -   Glassmorphism Text Area
    -   Glow Effects & Gradients
    -   Integrated Controls (TTS, Furigana)
2.  **Settings Modal**:
    -   Complex configuration with Switch and Tabs
    -   Antigravity Aesthetics (Dark/Glass modal)
3.  **Design System**:
    -   Dark Mode Default (#0d0b14)
    -   Neon Pink (#ff2d55) & Blue (#3b82f6) Accents
    -   Typography: Geist Sans (default) & Inter logic

## Setup & Run
```bash
cd frontend
npm install
npm run dev
```

## Next Steps
1.  Connect the "Tahlil qilish" button to a real backend API (FastAPI recommended to wrap the `fugashi` logic).
2.  Implement the Flashcards and Grammar pages using the provided components.
3.  Migrate the CSV loading logic to Next.js API Routes (if keeping serverless) or Python Backend.
