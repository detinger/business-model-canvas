# BMC Master

BMC Master is a frontend-only Business Model Canvas workspace built with React, TypeScript, Vite, and Tailwind CSS. It combines a guided learning academy, an editable 9-block canvas, and a lightweight diagnostics dashboard for checking whether a business model is structurally complete.

## Features

- Learn the Business Model Canvas through a built-in academy with lessons, examples, pitfalls, quizzes, and progress tracking.
- Build canvases using the standard 9 BMC blocks: Key Partners, Key Activities, Key Resources, Value Propositions, Customer Relationships, Channels, Customer Segments, Cost Structure, and Revenue Streams.
- Start from built-in templates or create custom canvases from scratch.
- Add, edit, color-code, prioritize, and delete canvas cards.
- Use block-specific side guides and quick-add suggestions while editing.
- Clone templates into editable custom canvases.
- Rename, clear, and delete custom canvases.
- Persist canvases and academy progress in browser `localStorage`.
- Import and export canvases as JSON.
- Export the active canvas as a standalone SVG.
- Review canvas completeness, pillar balance, statistics, and audit warnings in the diagnostics dashboard.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- lucide-react
- canvas-confetti

## Project Structure

```text
src/
  App.tsx                         App state, tab routing, canvas CRUD, import handling
  main.tsx                        React entry point
  index.css                       Tailwind import, theme tokens, print styles
  components/
    Layout.tsx                    App shell, navigation, canvas actions, modals
    LearningHub.tsx               Academy lessons, quizzes, completion progress
    CanvasGrid.tsx                9-block canvas layout and card operations
    CanvasCard.tsx                Editable canvas card UI
    BlockDetail.tsx               Side guide and quick-add suggestions
    Dashboard.tsx                 Completeness, balance, and smart audit logic
    Modal.tsx                     Reusable modal wrapper
    BrandMark.tsx                 In-app mark
  data/
    academyData.ts                Lesson, quiz, example, and pitfall content
    templates.ts                  Canvas data types and built-in templates
  hooks/
    useLocalStorage.ts            Local persistence helper
  utils/
    exportCanvasAsSvg.ts          SVG export generator
```

Other notable files:

- `public/favicon.svg` and `public/icons.svg` contain static public assets.
- `netlify.toml` configures the production build, publish directory, SPA fallback, and security headers.
- `dist/` contains generated production output and can be rebuilt with `npm run build`.

## Getting Started

### Prerequisites

- Node.js
- npm

Using the current Node.js LTS release is recommended.

### Install Dependencies

```bash
npm install
```

### Start Development

```bash
npm run dev
```

Vite prints the local app URL, usually:

```text
http://localhost:5173
```

### Build

```bash
npm run build
```

The production bundle is written to `dist/`.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Available Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` runs TypeScript project checks and creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

## App Workflows

### Academy

The app opens on the Academy tab. Users can move through an introductory lesson and lessons for each BMC block. Perfect quiz completion marks a lesson as mastered and stores the lesson ID locally.

### Canvas Creator

The Creator tab is the main editing workspace. Built-in templates are read-only for destructive canvas-level actions, but they can be cloned into editable custom canvases. Custom canvases can be renamed, cleared, deleted, imported, exported, and exported as SVG.

### Diagnostics

The Dashboard tab analyzes the active canvas. Current checks include:

- Overall completeness based on filled blocks, card density, and text detail.
- Desirability, feasibility, and viability balance.
- Total item count and active block count.
- Audit warnings for missing value propositions, channels, customer segments, key resources, and cost drivers.

## Data Persistence

The app stores data in browser `localStorage` under these keys:

- `bmc_canvases`
- `bmc_active_id`
- `bmc_completed_lessons`

There is no backend, database, authentication, or cloud sync. Data is local to the current browser profile and device. Clearing browser storage removes saved canvases and academy progress.

## Import And Export

### JSON Export

JSON export downloads the full active canvas object, including metadata and all block cards.

### JSON Import

JSON import expects an object with at least:

- `name`
- `blocks`

The `blocks` object must contain arrays for:

- `kp`
- `ka`
- `kr`
- `vp`
- `cr`
- `ch`
- `cs`
- `cost`
- `revenue`

Imported canvases are assigned a new local ID and are treated as editable custom canvases.

### SVG Export

SVG export downloads a visual version of the active canvas with the BMC layout, card colors, priority labels, metadata, empty states, and overflow indicators.

## Built-In Content

- Template canvases live in `src/data/templates.ts`.
- Academy lessons and quizzes live in `src/data/academyData.ts`.
- Academy images live in `src/assets/`.
- Quick-add suggestions live in `src/components/BlockDetail.tsx`.

## Deployment

This project is configured for static SPA deployment on Netlify:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback: all routes redirect to `/index.html`
- Security headers are configured in `netlify.toml`

No environment variables are required.

## Current Limitations

- The app is single-user and browser-local.
- Import validation checks only the basic canvas shape.
- Card ordering is append-only; there is no drag-and-drop sorting yet.
- JSON import uses pasted text rather than file upload.
- Export formats are currently JSON and SVG only.
- There is no automated test suite yet.

## Improvement Roadmap

- Add drag-and-drop card ordering within and across BMC blocks.
- Add a file picker for JSON import and clearer validation messages for malformed imports.
- Add undo/redo for card and canvas edits.
- Add PNG and PDF export for easier sharing outside design tools.
- Extract diagnostics scoring into pure utility functions and add unit tests.
- Add tests for `useLocalStorage`, import validation, SVG export, and academy quiz completion.
- Add richer canvas metadata such as owner, version, last edited date, and assumptions.
- Add data backup/restore for all local canvases at once.
- Add optional backend persistence or sync for teams.
- Improve accessibility for keyboard-only editing, modal focus management, ARIA labels, and reduced-motion preferences.
- Add responsive usability checks for dense canvases on small screens.
- Add search/filtering across canvases and cards.
- Add template categories and starter canvases by industry or business model pattern.
- Add an assumptions/experiments layer that links canvas cards to validation tasks.

## License

No explicit license file is currently included. Add a license before publishing, distributing, or accepting external contributions.
