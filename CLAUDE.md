# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Water Test Analyzer is a macOS desktop app built with **Tauri 1.x** (Rust backend + vanilla HTML/CSS/JS frontend) for analyzing well water test results for tropical fish breeding. It supports 41+ fish species with automated water parameter analysis, treatment recommendations, and species compatibility checking.

## Build & Development Commands

```bash
npm run dev              # Development mode with hot-reload (frontend only; backend changes need restart)
npm run build            # Production build (current architecture)
npm run build:universal  # Universal binary (Intel + Apple Silicon)
npm run format           # Prettier on src/**/*.{js,html,css}
npm test                 # Jest tests
cargo fmt --manifest-path src-tauri/Cargo.toml   # Format Rust code
cargo clippy --manifest-path src-tauri/Cargo.toml # Lint Rust code
```

Build output: `src-tauri/target/release/bundle/dmg/` (single arch) or `src-tauri/target/universal-apple-darwin/release/bundle/dmg/` (universal).

## Architecture

### Frontend (`src/`)
- **No framework** — vanilla JS with direct DOM manipulation
- `index.html` — complete UI (forms, dashboard, analysis views)
- `app.js` — main application logic, event handling, Tauri IPC via `window.__TAURI__.tauri.invoke()`
- `data/fishSpecies.js` — species database (41+ species with optimal water parameters, breeding requirements)
- `data/sampleData.js` — sample test data for development
- `styles.css` — all styling with CSS variables for theming
- State managed via global `appState` object; custom species persisted in localStorage

### Backend (`src-tauri/`)
- `src/main.rs` — Tauri commands, SQLite operations (via rusqlite), analysis logic
- SQLite database with two tables: `water_tests` and `treatments`
- Database location: `~/Library/Application Support/com.iansfishroom.watertestanalyzer/`
- Database schema migrations live in the `init_database()` function in main.rs

### Data Flow
User input → frontend validation → `invoke()` Tauri command → Rust saves to SQLite → analysis computed client-side using species data

## Key Conventions

- Frontend uses ES6 modules for data files, addEventListener pattern for events
- Rust backend uses `#[tauri::command]` decorated functions, Mutex-wrapped DB connection, parameterized SQL queries
- New fish species: add to `fishSpecies.js` array following the existing structure
- Tauri config (`src-tauri/tauri.conf.json`): app ID is `com.iansfishroom.watertestanalyzer`, min macOS 10.15, window 1200x800

## Water Parameters

The app tracks 20+ parameters: pH, conductivity, TDS, KH, GH, iron, manganese, nitrate, nitrite, chlorine (free/total), turbidity, bacteria counts, E. coli, coliforms, enterococci, plus subcontracted parameters (ammonia, copper, calcium, magnesium, phosphate).
