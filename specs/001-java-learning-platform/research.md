# Research: Java & Full-Stack Learning Platform

**Date**: 2026-03-05
**Feature**: 001-java-learning-platform

## Technology Decisions

### Framework: React + Vite

**Decision**: React 18 with Vite 5

| Alternative | Rationale for Rejection |
|-------------|------------------------|
| Vue | Smaller ecosystem for learning resources |
| Svelte | Smaller community, fewer libraries |
| Angular | Overkill for personal project |
| Plain JS | Harder to maintain, no type safety |

**Rationale**: React has the largest ecosystem, excellent documentation, and strong TypeScript support. Vite provides instant hot module replacement and fast builds.

---

### Storage: Dexie.js (IndexedDB)

**Decision**: Dexie.js for persistent data, localStorage for preferences

| Alternative | Rationale for Rejection |
|-------------|------------------------|
| localStorage | Only 5MB, poor for structured data |
| SQLite (sql.js) | Overhead for simple use case |
| RxDB | More complex than needed |
| Cloud storage | Violates local-only requirement |

**Rationale**: Dexie.js provides a clean Promise-based API for IndexedDB with excellent TypeScript support. It's lightweight and perfect for local-first applications.

---

### Routing: React Router 6

**Decision**: React Router 6 for client-side routing

**Rationale**: Standard routing solution for React, supports all SPA requirements including nested routes and navigation guards.

---

### State Management: React Context + Hooks

**Decision**: Built-in React Context for global state

**Rationale**: Simple app scope - no need for Redux. React Context + custom hooks provide sufficient state management.

---

### Styling: CSS Modules + CSS Variables

**Decision**: CSS Modules with CSS Variables for theming

| Alternative | Rationale for Rejection |
|-------------|------------------------|
| Tailwind | Adds build complexity |
| Styled-components | Runtime overhead |
| Sass | Additional dependency |

**Rationale**: Native CSS solution with no extra dependencies. CSS Variables enable easy theming.

---

## Key Findings

1. **Local Development**: Use `npm run dev` with Vite. Access via `http://localhost:5173`. Use `--host` flag for mobile testing on same network.

2. **Mobile Testing**: Run `npm run dev -- --host` to access from mobile device on same WiFi.

3. **PWA Support**: Can add `vite-plugin-pwa` later for offline installation if needed.

4. **Data Export**: IndexedDB data can be exported/imported as JSON for backup.

## Assumptions

- Single-user personal use (no authentication needed)
- Modern browser support (ES2022)
- No server-side component required
- Data persists only in the browser
