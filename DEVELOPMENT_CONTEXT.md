# Water Test Analyzer - Full Development Context

**Purpose:** This document provides complete context for an AI assistant (Claude Code or similar) to continue development of this project. Use this as a prompt/context when resuming work.

---

## Project Summary

Water Test Analyzer is a **macOS desktop application** built with **Tauri 1.x** (Rust backend + vanilla HTML/CSS/JS frontend). It analyzes well water test results for tropical fish breeding operations. The app supports **41+ fish species** with automated water parameter analysis, treatment recommendations, species compatibility checking, historical trend visualization, and comprehensive reporting.

**Owner:** Ian's Fish Room Workshop (MMWC)
**Version:** 1.0.0
**License:** MIT

---

## Technology Stack

| Component | Technology | Notes |
|-----------|-----------|-------|
| Framework | Tauri 1.x | Desktop app framework |
| Backend | Rust | Commands, SQLite, file I/O |
| Frontend | Vanilla JS/HTML/CSS | No framework, ES6 modules |
| Database | SQLite (rusqlite) | Local file storage |
| Charts | Chart.js 4.4.7 | UMD build, loaded via script tag |
| PDF Export | jsPDF 2.5.2 + html2canvas 1.4.1 | UMD builds |
| PDF Import | PDF.js | For Science Direct lab reports |

### Key Architecture Decisions
- **No frontend build step** — `devPath` and `distDir` both point to `../src`
- **No frontend framework** — Vanilla JS with direct DOM manipulation, global `appState` object
- **ES6 modules** — Data files (species, samples, logo) use `export` syntax, loaded via `import`
- **Libraries as UMD globals** — Chart.js, jsPDF, html2canvas loaded as `<script>` tags, not npm imports
- **Tauri IPC** — Frontend calls Rust via `window.__TAURI__.tauri.invoke()`
- **Single Rust file** — All backend logic in `main.rs` (~500 lines)
- **Single JS file** — All frontend logic in `app.js` (~2900 lines)

---

## File Structure

```
water-test-analyzer/
├── package.json              # npm config, scripts
├── CLAUDE.md                 # AI assistant instructions
├── FEATURES_AND_FUNCTIONS.md # Complete feature documentation
├── USER_MANUAL.md            # End-user manual
├── DEVELOPMENT_REFERENCE.md  # Upgrade/modification guide
├── DEVELOPMENT_CONTEXT.md    # This file
├── icons/
│   └── Aqua_Analyst.png      # App logo (source)
├── src/
│   ├── index.html            # Complete UI with all views
│   ├── app.js                # All application logic
│   ├── styles.css            # All styles + print styles
│   ├── data/
│   │   ├── fishSpecies.js    # 41+ species with water params
│   │   ├── sampleData.js     # 3 sample tests for demo
│   │   └── logoBase64.js     # Base64-encoded logo for reports
│   └── lib/
│       ├── chart.min.js      # Chart.js 4.4.7
│       ├── jspdf.umd.min.js  # jsPDF 2.5.2
│       ├── html2canvas.min.js # html2canvas 1.4.1
│       ├── pdf.min.js        # PDF.js
│       └── pdf.worker.min.js # PDF.js worker
└── src-tauri/
    ├── Cargo.toml            # rusqlite, serde, serde_json, tauri
    ├── tauri.conf.json       # App config, permissions, window settings
    ├── build.rs              # Tauri build script
    ├── icons/                # App icons for bundling
    └── src/
        └── main.rs           # All Rust commands + DB init
```

---

## Database

**Location:** `~/Library/Application Support/com.iansfishroom.watertestanalyzer/water_tests.db`

### Tables

**`water_tests`** — Stores all water test results
- `id` INTEGER PRIMARY KEY AUTOINCREMENT
- `test_date`, `lab_name`, `sample_location` TEXT NOT NULL
- Microbiological: `ecoli`, `total_coliforms`, `enterococci`, `bacteria_22c`, `bacteria_37c` REAL NOT NULL
- Chemistry: `ph`, `conductivity`, `tds`, `total_alkalinity`, `total_hardness`, `iron`, `manganese`, `nitrate`, `nitrite`, `chlorine_total`, `chlorine_free`, `turbidity` REAL NOT NULL
- Optional: `ammonia`, `copper`, `calcium`, `magnesium`, `phosphate` REAL (nullable)
- `notes` TEXT, `created_at` TEXT NOT NULL

**`treatments`** — Treatment records linked to tests
- `id` INTEGER PRIMARY KEY AUTOINCREMENT
- `test_id` INTEGER NOT NULL (FK to water_tests)
- `treatment_type`, `description`, `status` TEXT NOT NULL
- `cost` REAL, `completed_date` TEXT (nullable)
- `created_at` TEXT NOT NULL

---

## Rust Backend Commands (main.rs)

| Command | Signature | Purpose |
|---------|-----------|---------|
| `save_water_test` | `(state, test: WaterTest) -> Result<i64>` | Insert new test, return ID |
| `get_all_water_tests` | `(state) -> Result<Vec<WaterTest>>` | Fetch all tests |
| `get_water_test` | `(state, id: i64) -> Result<WaterTest>` | Fetch single test |
| `delete_water_test` | `(state, id: i64) -> Result<()>` | Delete test |
| `analyze_water_test` | `(state, id: i64) -> Result<WaterAnalysis>` | Run analysis |
| `save_treatment` | `(state, treatment: Treatment) -> Result<i64>` | Create treatment |
| `get_treatments_for_test` | `(state, test_id: i64) -> Result<Vec<Treatment>>` | List treatments |
| `update_treatment` | `(state, id, status, completed_date) -> Result<()>` | Update treatment |
| `delete_treatment` | `(state, id: i64) -> Result<()>` | Delete treatment |
| `save_pdf_file` | `(path: String, data: Vec<u8>) -> Result<()>` | Write PDF to disk |
| `open_print_report` | `(html: String) -> Result<()>` | Create temp HTML, open for print |

### Rust Structs
- `WaterTest` — All test fields (Serialize, Deserialize)
- `Treatment` — Treatment fields (Serialize, Deserialize)
- `WaterAnalysis` — Analysis result with statuses and recommendations
- `SpeciesCompatibility` — Per-species compatibility result
- `AppState` — Mutex-wrapped SQLite connection

---

## Frontend Architecture (app.js)

### State Management
```javascript
const appState = {
  currentView: "dashboard",  // Active view name
  tests: [],                 // All loaded WaterTest objects
  currentTest: null,         // Currently viewed test
  selectedSpecies: [],       // Checked species IDs
  customSpecies: [],         // User-added species (from localStorage)
};
```

### View System
`showView(viewName)` hides all `.view` sections, shows the target, and triggers view-specific initialization:
- `dashboard` → `updateDashboard()`, `renderDashboardAlerts()`
- `test-list` → `renderTestList()`
- `new-test` → sets today's date
- `trends` → `renderTrendChart()`
- `compare` → `populateCompareDropdowns()`

### Key Function Groups

**Core:** `initEventListeners()`, `showView()`, `loadAllTests()`, `showNotification()`

**Test CRUD:** `handleFormSubmit()`, `showAnalysis()`, `renderAnalysis()`, `renderTestList()`, `updateDashboard()`

**Analysis:** `createStatusItem()`, `getStatusExplanation()`, `createParameterCard()`, `evaluateParameter()`, `renderSpeciesCompatibility()`

**Treatments:** `renderTreatmentCard()`, `renderTreatmentSummary()`, `bindTreatmentEvents()`, `showAddTreatmentDialog()`, `exportTreatmentsToCSV()`

**Charts/Compare:** `renderTrendChart()`, `populateCompareDropdowns()`, `renderComparison()`

**Reports:** `printAnalysisReport()`, `exportToPDF()`

**Import/Export:** `importFromScienceDirectPDF()`, `exportToCSV()`, `loadSampleData()`

**Species:** `showAddSpeciesDialog()`, `showManageSpeciesDialog()`, `loadCustomSpecies()`, `saveCustomSpecies()`, `getAllSpecies()`

**Alerts:** `getReminderSettings()`, `saveReminderSettings()`, `checkTestReminders()`, `renderDashboardAlerts()`, `showReminderSettingsDialog()`

---

## Tauri Configuration Highlights

```json
{
  "build": {
    "devPath": "../src",
    "distDir": "../src",
    "withGlobalTauri": true
  },
  "tauri": {
    "allowlist": {
      "fs": { "scope": ["$APPDATA/*", "$RESOURCE/*"] },
      "dialog": { "save": true, "open": true },
      "path": { "all": true },
      "window": { "close": true, "maximize": true, "minimize": true, "startDragging": true }
    }
  }
}
```

---

## Unit Conversions

- **GH:** Total Hardness (mg/L CaCO₃) ÷ 17.848 = °dH
- **KH:** Total Alkalinity (mg/L CaCO₃) ÷ 17.848 = °dH
- Lab reports use mg/L CaCO₃; species data uses °dH. The frontend converts in `renderSpeciesCompatibility()`.

---

## Species Database Format

Each species in `fishSpecies.js` has:
```javascript
{
  id: "species-id",
  commonName: "Name",
  scientificName: "Genus species",
  category: "Category",
  difficulty: "Beginner|Intermediate|Advanced",
  breeding: { difficulty: "Easy|Moderate|Difficult", notes: "..." },
  waterParams: {
    temperature: { min, max, optimal, unit: "°F", breeding },
    ph: { min, max, optimal, breeding },
    gh: { min, max, optimal, unit: "°dH", breeding },
    kh: { min, max, optimal, unit: "°dH", breeding },
    tds: { min, max, optimal, unit: "mg/L" },
    ammonia: { max: 0, critical: true },
    nitrite: { max: 0, critical: true },
    nitrate: { max, optimal, unit: "mg/L" },
    copper: { max, critical?: boolean, unit: "mg/L" },
  },
  notes: "Care notes"
}
```

41+ built-in species: Tetras (10), Cichlids (5), Livebearers (5), Catfish (4), Barbs (2), Danios (2), Gouramis (4), Rasboras (2), Bettas (1), Shrimp (3), Snails (3), Loaches (1).

---

## localStorage Keys

| Key | Default | Format |
|-----|---------|--------|
| `customSpecies` | `[]` | JSON array of species objects (same format as fishSpecies.js) |
| `reminderSettings` | `{ reminderIntervalDays: 90, enabled: true }` | JSON object |

---

## Build & Deploy

```bash
# Development
npm run dev

# Production build (current architecture)
npm run build
# Output: src-tauri/target/release/bundle/dmg/Water Test Analyzer_1.0.0_aarch64.dmg

# Universal binary
npm run build:universal
# Output: src-tauri/target/universal-apple-darwin/release/bundle/dmg/

# Format
npm run format
cargo fmt --manifest-path src-tauri/Cargo.toml
```

---

## Important Implementation Details

### PDF Export Flow
1. User clicks "Export PDF"
2. `exportToPDF()` calls `window.__TAURI__.dialog.save()` for native file picker
3. Uses `html2canvas` to capture `#analysis-container` as canvas
4. Converts canvas to jsPDF pages
5. Gets PDF as `ArrayBuffer`, converts to `Uint8Array`
6. Calls Rust `save_pdf_file` with path + byte array
7. Rust writes bytes directly to filesystem (bypasses Tauri FS scope)

### Print Report Flow
1. `printAnalysisReport()` builds complete HTML string with inline CSS
2. Renders trend chart via offscreen canvas (animation disabled)
3. Includes base64 logo, treatments, notes
4. Calls Rust `open_print_report` which writes temp file and opens it
5. JavaScript in the generated HTML auto-triggers `window.print()`

### Analysis Flow
1. `showAnalysis(testId)` calls 3 Rust commands in parallel:
   - `get_water_test` — test data
   - `analyze_water_test` — analysis result
   - `get_treatments_for_test` — treatment records
2. `renderAnalysis()` builds the complete analysis view DOM
3. Species compatibility is computed client-side in `renderSpeciesCompatibility()`

### Science Direct PDF Import
1. User selects PDF file
2. PDF.js extracts text from all pages
3. Regex patterns match parameter names and values specific to Science Direct format
4. Matched values auto-populate the new test form
5. User reviews and submits

---

## Known Issues & Technical Debt

1. **app.js size** — ~2900 lines in a single file. Consider splitting into modules (e.g., `analysis.js`, `treatments.js`, `charts.js`) if adding significant new features.
2. **No test editing** — Users must delete and re-enter tests to correct mistakes.
3. **PDF import fragility** — Regex parsing is specific to Science Direct Ltd format.
4. **Species compatibility duplication** — Backend analysis and frontend rendering both evaluate compatibility separately.
5. **No automated UI tests** — Only Jest configured, no test files.
6. **Unsigned app** — Requires right-click > Open on first launch (Gatekeeper bypass).
7. **No error boundaries** — Unhandled errors show in console only.
8. **Tauri 1.x** — Will need migration when Tauri 2.x becomes the standard.

---

## How to Continue Development

When resuming work on this project with Claude Code or similar AI assistant:

1. **Read this file** — It provides the full context needed
2. **Read CLAUDE.md** — Contains build commands and conventions
3. **Read DEVELOPMENT_REFERENCE.md** — Has "how to" recipes for common changes
4. **Read the relevant source files** before making changes:
   - `src/app.js` for frontend logic
   - `src-tauri/src/main.rs` for backend commands
   - `src/index.html` for UI structure
   - `src/styles.css` for styling
   - `src/data/fishSpecies.js` for species data

### Prompt Template for New Sessions

```
I'm continuing development on the Water Test Analyzer app. Please read:
- DEVELOPMENT_CONTEXT.md (full project context)
- CLAUDE.md (build commands and conventions)

Then read the relevant source files for the changes I need:
- src/app.js
- src-tauri/src/main.rs
- src/index.html
- src/styles.css

I want to: [describe your changes here]
```
