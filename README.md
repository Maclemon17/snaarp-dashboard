# Snaarp Dashboard

A drag-and-drop analytics dashboard built with React + TypeScript, faithfully reproducing the Snaarp UI design.

## Tech Stack

- **React 18** + **TypeScript** (Vite scaffold)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **@dnd-kit** (`core` + `sortable` + `utilities`) — drag-and-drop
- **Recharts** — bar, line, area, pie charts
- **Lucide React** — icons

## Features

- 6 draggable widget sections matching the design
- Drag handle on each widget header (grip icon)
- Layout persisted to `localStorage` — survives page refresh
- Keyboard-accessible drag-and-drop (Tab + Space/Enter)
- Collapsible widget sections via chevron toggle
- Bar/Line chart toggle on File Sharing and Total Email charts
- Sortable Online Users table
- All charts built with realistic mock data

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Deployment

Push to GitHub and connect the repo to Vercel — it auto-detects Vite. No extra config needed.

## Project Structure

```
src/
├── components/
│   ├── layout/       Sidebar, Topbar
│   ├── shared/       StatCard, SectionHeader, MonthSelector, SortableWidget
│   └── widgets/      One file per dashboard section
├── data/             All mock data
├── types/            TypeScript interfaces
└── App.tsx           DnD context + widget routing
```

## Challenges

<!-- - **recharts + Vite 8**: react-is needed to be installed explicitly as a peer dep. -->
- **Drag handle isolation**: Handle props are threaded through props so only the grip icon triggers drag — prevents conflicts with charts and table interactions inside widgets.
- **verbatimModuleSyntax**: Vite 8 enforces type-only imports for dnd-kit event types.
