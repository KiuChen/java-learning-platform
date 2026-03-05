# Quickstart: Java & Full-Stack Learning Platform

**Date**: 2026-03-05
**Feature**: 001-java-learning-platform

## Prerequisites

- Node.js 18+
- npm 9+

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd <project-directory>

# Install dependencies
npm install
```

## Development

```bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Testing on Mobile

To test on mobile devices on the same network:

```bash
npm run dev -- --host
```

Then access from mobile using your computer's IP address (e.g., `http://192.168.1.x:5173`)

## Build

```bash
# Build for production
npm run build
```

Output will be in the `dist/` folder.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages (Questions, Notes, Quiz, Progress)
├── services/       # Business logic (db, quiz, stats)
├── stores/         # React Context stores
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── types/          # TypeScript definitions
└── data/           # Seed questions and categories
```

## Key Features

1. **Questions**: Browse and study 500+ Java/full-stack interview questions
2. **Notes**: Create and organize personal learning notes
3. **Quiz**: Take interactive quizzes to test knowledge
4. **Progress**: Track learning statistics and goals

## Data Storage

All data is stored locally in the browser using IndexedDB:
- Questions, Notes, Quiz results persist across sessions
- User preferences stored in localStorage
- No account or cloud required
