# Water Test Analyzer - Development Reference

**Purpose:** Reference guide for future upgrades and modifications to the Water Test Analyzer app.

---

## Quick Start for Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Build universal binary (Intel + Apple Silicon)
npm run build:universal

# Format code
npm run format

# Run tests
npm test

# Lint Rust
cargo clippy --manifest-path src-tauri/Cargo.toml

# Format Rust
cargo fmt --manifest-path src-tauri/Cargo.toml
```

---

## Project Structure

```
water-test-analyzer/
├── package.json              # npm scripts and dependencies
├── CLAUDE.md                 # AI assistant instructions
├── src/                      # Frontend (served directly, no build step)
│   ├── index.html            # Complete UI markup
│   ├── app.js                # Main application logic (~2900 lines)
│   ├── styles.css            # All styling with CSS variables
│   ├── data/
│   │   ├── fishSpecies.js    # 41+ species database (ES6 export)
│   │   ├── sampleData.js     # Sample test data (ES6 export)
│   │   └── logoBase64.js     # Embedded logo (ES6 export)
│   └── lib/
│       ├── chart.min.js      # Chart.js v4.4.7 UMD
│       ├── jspdf.umd.min.js  # jsPDF v2.5.2 UMD
│       ├── html2canvas.min.js # html2canvas v1.4.1
│       ├── pdf.min.js        # PDF.js (for import)
│       └── pdf.worker.min.js # PDF.js worker
└── src-tauri/                # Rust backend
    ├── Cargo.toml            # Rust dependencies
    ├── tauri.conf.json       # Tauri configuration
    ├── build.rs              # Tauri build script
    ├── icons/                # App icons (icns, png)
    └── src/
        └── main.rs           # All Rust commands and DB logic
```

---

## How to Make Common Changes

### Add a New Water Parameter

1. **Database (`main.rs`):**
   - Add field to `WaterTest` struct
   - Add column to `CREATE TABLE` in `init_database()`
   - Add migration `ALTER TABLE` for existing databases
   - Update all INSERT/SELECT queries in `save_water_test`, `get_all_water_tests`, `get_water_test`
   - Add analysis logic in `analyze_water_test` if needed

2. **Frontend (`index.html`):**
   - Add form field in the appropriate fieldset
   - Include label, input, and target hint

3. **Frontend (`app.js`):**
   - Add to `handleFormSubmit()` data collection
   - Add to `renderAnalysis()` parameter cards
   - Add to `evaluateParameter()` evaluation logic
   - Add to `exportToCSV()` headers and row data
   - Add to `renderComparison()` comparison rows
   - Add option to trend chart parameter dropdown

### Add a New Fish Species (Built-in)

Edit `src/data/fishSpecies.js` and add an object following this structure:

```javascript
{
  id: "species-id",           // lowercase, hyphenated
  commonName: "Common Name",
  scientificName: "Genus species",
  category: "Category",       // Tetra, Cichlid, Livebearer, etc.
  difficulty: "Beginner",     // Beginner, Intermediate, Advanced
  breeding: {
    difficulty: "Easy",       // Easy, Moderate, Difficult
    notes: "Breeding notes here",
  },
  waterParams: {
    temperature: { min: 72, max: 82, optimal: 77, unit: "°F", breeding: 78 },
    ph: { min: 6.0, max: 7.5, optimal: 6.8, breeding: 6.5 },
    gh: { min: 2, max: 10, optimal: 5, unit: "°dH", breeding: 4 },
    kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
    tds: { min: 100, max: 300, optimal: 150, unit: "mg/L" },
    ammonia: { max: 0, critical: true },
    nitrite: { max: 0, critical: true },
    nitrate: { max: 20, optimal: 10, unit: "mg/L" },
    copper: { max: 0.01, unit: "mg/L" },
  },
  notes: "General care notes.",
}
```

### Add a New Tauri Command

1. **Rust (`main.rs`):**
   ```rust
   #[tauri::command]
   fn my_command(state: State<AppState>, param: String) -> Result<ReturnType, String> {
       let conn = state.db.lock().map_err(|e| e.to_string())?;
       // Implementation
       Ok(result)
   }
   ```

2. **Register in `main()` invoke_handler:**
   ```rust
   .invoke_handler(tauri::generate_handler![
       // ... existing commands ...
       my_command,
   ])
   ```

3. **Call from frontend:**
   ```javascript
   const result = await invoke("my_command", { param: "value" });
   ```

### Add a New View

1. **HTML (`index.html`):** Add section inside `<main>`:
   ```html
   <section id="my-view" class="view">
     <div class="card">
       <h2>My View</h2>
       <!-- content -->
     </div>
   </section>
   ```

2. **Navigation (`index.html`):** Add button in header-actions:
   ```html
   <button id="my-view-btn" class="btn btn-secondary">My View</button>
   ```

3. **JavaScript (`app.js`):**
   - Add event listener in `initEventListeners()`
   - Add case in `showView()` switch
   - Create render function

### Add a New Treatment Type

In `app.js`, find `showAddTreatmentDialog()` and add the option to the treatment_type select dropdown. No backend changes needed — the type is stored as a text string.

### Modify Analysis Logic

The main analysis runs in Rust in `analyze_water_test()` function in `main.rs`. It evaluates:
- Microbiological: E. coli, coliforms, enterococci, bacteria counts
- Nitrogen: ammonia, nitrite, nitrate
- Hardness: pH, GH, KH, TDS
- Metals: iron, manganese, copper

Each category returns a status string. Modify the threshold values and logic in this function.

Species compatibility is evaluated on the frontend in `renderSpeciesCompatibility()` in `app.js`, which compares test values against species `waterParams` ranges.

### Modify Print Report Layout

The print report HTML is generated in `printAnalysisReport()` in `app.js`. It builds a complete self-contained HTML document with inline CSS. Key sections:
- Logo/branding header (uses base64-encoded logo from `logoBase64.js`)
- Timestamp
- Status cards
- Parameter grid
- Species compatibility table
- Treatments section
- Trend chart (rendered via offscreen canvas)
- User notes

---

## Database Migrations

The database uses SQLite. Schema changes require migration code in `init_database()` in `main.rs`. Pattern for adding columns to existing tables:

```rust
// Add new column (ignore error if already exists)
let _ = conn.execute(
    "ALTER TABLE water_tests ADD COLUMN new_field REAL DEFAULT 0",
    [],
);
```

Always use `let _ =` to ignore the "duplicate column" error when the column already exists. This ensures the migration is idempotent.

---

## Tauri Configuration

Key settings in `src-tauri/tauri.conf.json`:

| Setting | Value | Notes |
|---------|-------|-------|
| `devPath` | `../src` | Frontend source directory |
| `distDir` | `../src` | Same as dev (no build step) |
| `withGlobalTauri` | `true` | Exposes `window.__TAURI__` |
| App ID | `com.iansfishroom.watertestanalyzer` | Bundle identifier |
| Min macOS | `10.15` | Catalina+ |
| Window | 1200x800 (min 800x600) | Default size |

### File System Scope
The Tauri FS allowlist permits access to:
- `$APPDATA/*` — App data directory
- `$RESOURCE/*` — Bundle resources

The `save_pdf_file` Rust command bypasses FS scope by writing directly via `std::fs::write`.

### Dialog Permissions
- `dialog.save`: true (for PDF/CSV export)
- `dialog.open`: true (for PDF import)

---

## CSS Architecture

### CSS Variables (Theme)
Defined in `:root` in `styles.css`. Key variables:
- `--primary`, `--primary-hover` — Blue accent colors
- `--success`, `--warning`, `--danger` — Status colors
- `--bg-primary`, `--bg-secondary` — Background colors
- `--text-primary`, `--text-secondary` — Text colors
- `--spacing-xs` through `--spacing-xl` — Spacing scale
- `--radius-sm`, `--radius-md`, `--radius-lg` — Border radii

### Print Styles
Print-specific styles are in `@media print` block at the end of `styles.css`:
- Hides header, navigation buttons, treatment action buttons
- Adjusts layout for paper
- `@page { margin: 15mm; }` for consistent margins

### Key CSS Classes
| Class | Usage |
|-------|-------|
| `.card` | Content container with shadow |
| `.btn`, `.btn-primary`, `.btn-secondary` | Button styles |
| `.form-row`, `.form-group` | Form layout |
| `.status-safe`, `.status-warning`, `.status-danger` | Status indicators |
| `.treatment-card` | Treatment display cards |
| `.compare-table` | Comparison table |
| `.alert`, `.alert-danger`, `.alert-warning` | Dashboard alerts |

---

## localStorage Keys

| Key | Purpose | Format |
|-----|---------|--------|
| `customSpecies` | User-added species | JSON array of species objects |
| `reminderSettings` | Test reminder config | `{ reminderIntervalDays: 90, enabled: true }` |

---

## Third-Party Libraries

| Library | Version | File | Purpose |
|---------|---------|------|---------|
| Chart.js | 4.4.7 | `src/lib/chart.min.js` | Trend line charts |
| jsPDF | 2.5.2 | `src/lib/jspdf.umd.min.js` | PDF generation |
| html2canvas | 1.4.1 | `src/lib/html2canvas.min.js` | HTML-to-canvas for PDF |
| PDF.js | — | `src/lib/pdf.min.js` + worker | PDF import parsing |

All are UMD builds loaded via `<script>` tags (not npm imports). They expose globals: `Chart`, `jspdf.jsPDF`, `html2canvas`, `pdfjsLib`.

---

## Potential Upgrade Paths

### Short-term Improvements
- **Edit test** — Allow editing existing tests instead of re-entering
- **Multiple sample locations** — Support tracking different water sources
- **Photo attachments** — Store photos of test kits/results
- **Dark mode** — CSS variables already set up for easy theming
- **Undo delete** — Soft-delete with recovery option

### Medium-term Features
- **Multi-tank management** — Track parameters per tank, not just source water
- **Automatic scheduling** — Notification system for test reminders (OS-level)
- **Water change calculator** — Calculate mix ratios for target parameters
- **Breeding log** — Track breeding attempts linked to water conditions
- **Cloud sync** — Optional backup to cloud storage

### Long-term / Architectural
- **Migrate to Tauri 2.x** — Major API changes, worth planning carefully
- **Add a frontend framework** — React/Vue/Svelte if app complexity grows significantly
- **API integration** — Connect to lab APIs for automatic result import
- **Mobile companion** — iOS/Android app (Tauri 2.x supports mobile)
- **Multi-user support** — User accounts with separate databases

### Known Technical Debt
- `app.js` is ~2900 lines — consider splitting into modules if adding features
- Species compatibility logic is duplicated between frontend and backend analysis
- No automated UI tests
- No error boundary / global error handler
- PDF import regex is fragile and lab-format-specific
