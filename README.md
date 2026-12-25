# Artifact Hub — Universal Discovery Layer

A responsive React + TypeScript prototype for a reusable discovery/navigation wrapper that can sit above independent HTML artifacts.

## Included interactions

- Floating translucent search dock with keyboard shortcut (`Cmd/Ctrl + K`, `/`)
- Discovery panel with popular artifacts and live metadata search
- Quick views: popular, recently viewed, favorites, created by me
- Composable category, team, type and status filters
- Favorites toggle
- Left-side personal workspace pane
- Right-side contextual artifact inspector
- Selecting an artifact updates the workspace preview and recent history
- Escape closes active surfaces; clicking outside closes search
- Responsive layout for smaller screens

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  App.tsx       Global wrapper, discovery UI and interaction state
  data.ts       Example artifact registry and metadata types
  main.tsx      React entry point
  styles.css    Design system and responsive styling
```

## Integration notes

This is a front-end prototype with an in-memory sample registry. For production, replace `artifacts` in `src/data.ts` with a central metadata/search API and persist favorites/recent history per user. The wrapper should be mounted by a shared entry point or embedded into each artifact through a common package/iframe integration. Keep the underlying artifact isolated from the discovery UI; use a stable artifact URL/ID to navigate between applications.

The `url` field is optional in the metadata type and can be populated by your registry. The current demo selects artifacts in-place to illustrate the experience rather than navigating to real application URLs.

## Structure to do
Artifact Platform
│
├── Design System
│   ├── Tokens
│   ├── Typography
│   └── Components
│
├── Global Wrapper
│   ├── Floating Search Dock
│   ├── Discovery Overlay
│   ├── Left Workspace Pane
│   ├── Right Inspector Pane
│   └── Keyboard Shortcuts
│
├── Artifact Services
│   ├── Metadata Registry
│   ├── Search API
│   ├── Favorites / History
│   └── Usage & Ratings
│
└── Artifact Runtime
    └── Independent HTML applications

## to set up
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppShell } from 'artifact-hub'
import 'artifact-hub/style.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppShell>
      <App />
    </AppShell>
  </StrictMode>,
)