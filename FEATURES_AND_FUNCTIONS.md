# Water Test Analyzer - Features & Functions Reference

**Version:** 1.0.0
**Author:** Ian's Fish Room Workshop (MMWC)
**Platform:** macOS (Tauri 1.x desktop application)

---

## Table of Contents

1. [Application Overview](#application-overview)
2. [Views & Navigation](#views--navigation)
3. [Water Test Management](#water-test-management)
4. [Analysis Engine](#analysis-engine)
5. [Species Compatibility](#species-compatibility)
6. [Treatment Tracking](#treatment-tracking)
7. [Historical Trends](#historical-trends)
8. [Test Comparison](#test-comparison)
9. [Print & PDF Export](#print--pdf-export)
10. [Data Import/Export](#data-importexport)
11. [Alerts & Reminders](#alerts--reminders)
12. [Custom Species Management](#custom-species-management)
13. [Rust Backend Commands](#rust-backend-commands)
14. [Database Schema](#database-schema)
15. [Water Parameters Reference](#water-parameters-reference)
16. [Species Database](#species-database)

---

## 1. Application Overview

Water Test Analyzer is a macOS desktop app for analyzing well water test results specifically designed for tropical fish breeding operations. It tracks 20+ water parameters, supports 41+ fish species, provides automated analysis with treatment recommendations, and checks species compatibility against measured water conditions.

### Technology Stack
- **Frontend:** Vanilla HTML/CSS/JavaScript (ES6 modules, no framework)
- **Backend:** Rust with Tauri 1.x framework
- **Database:** SQLite via rusqlite
- **Charts:** Chart.js v4.4.7 (UMD)
- **PDF Export:** jsPDF v2.5.2 + html2canvas v1.4.1
- **PDF Import:** PDF.js (for Science Direct lab reports)

---

## 2. Views & Navigation

The app has 6 main views, switched via `showView(viewName)`:

| View | ID | Description |
|------|----|-------------|
| Dashboard | `dashboard-view` | Home screen with latest test summary, quick stats, species list, alerts |
| New Test | `new-test-view` | Form for entering water test parameters |
| Test List | `test-list-view` | Chronological list of all saved tests |
| Analysis | `analysis-view` | Detailed analysis of a single test |
| Trends | `trends-view` | Historical parameter charts with date filtering |
| Compare | `compare-view` | Side-by-side comparison of two tests |

### Navigation Buttons (Header)
- **Home** — Return to dashboard
- **Add Species** — Open custom species dialog
- **Manage** — Manage custom species (edit/delete)
- **Sample Data** — Load 3 sample water tests for demo
- **Export** — Export all tests to CSV
- **Import PDF** — Import from Science Direct PDF lab report
- **Trends** — View historical trend charts
- **Compare** — Compare two water tests side-by-side
- **+ New Test** — Open new test entry form
- **View Tests** — Show all saved tests

---

## 3. Water Test Management

### Recording a New Test (`handleFormSubmit()`)
- Validates all required fields
- Collects 22 parameters from the form
- Saves via Rust `save_water_test` command
- Automatically navigates to analysis view after save

### Test Parameters

#### Required (In-House Tests)
| Parameter | Field | Unit | Target |
|-----------|-------|------|--------|
| E. coli | `ecoli` | CFU/100ml | 0 |
| Total Coliforms | `total_coliforms` | CFU/100ml | 0 |
| Enterococci | `enterococci` | CFU/100ml | 0 |
| Bacteria 22°C | `bacteria_22c` | CFU/ml | <100 |
| Bacteria 37°C | `bacteria_37c` | CFU/ml | <20 |
| pH | `ph` | — | 6.5–7.5 |
| Conductivity | `conductivity` | µS/cm | 200–800 |
| TDS | `tds` | mg/L | 100–400 |
| Total Alkalinity (KH) | `total_alkalinity` | mg/L CaCO₃ | varies |
| Total Hardness (GH) | `total_hardness` | mg/L CaCO₃ | varies |
| Iron | `iron` | mg/L | <0.3 |
| Manganese | `manganese` | mg/L | <0.05 |
| Nitrate | `nitrate` | mg/L | <40 |
| Nitrite | `nitrite` | mg/L | 0 |
| Chlorine Total | `chlorine_total` | mg/L | 0 |
| Chlorine Free | `chlorine_free` | mg/L | 0 |
| Turbidity | `turbidity` | NTU | <1 |

#### Optional (Subcontracted Parameters)
| Parameter | Field | Unit | Notes |
|-----------|-------|------|-------|
| Ammonia | `ammonia` | mg/L | Critical: must be 0 |
| Copper | `copper` | mg/L | Critical: <0.02 |
| Calcium | `calcium` | mg/L | Component of GH |
| Magnesium | `magnesium` | mg/L | Component of GH |
| Phosphate | `phosphate` | mg/L | For planted tanks: 0.5–2.0 |

### Unit Conversions
- **GH/KH:** 1 °dH = 17.848 mg/L CaCO₃
- The app stores values in mg/L CaCO₃ and converts to °dH for species compatibility

### Test Operations
- **View Analysis** — `showAnalysis(testId)`: loads test + analysis + treatments
- **Delete Test** — `delete_water_test`: removes test and associated treatments
- **Edit** — Not implemented (re-enter as new test)

---

## 4. Analysis Engine

Analysis is performed in Rust (`analyze_water_test` command) and returns a `WaterAnalysis` struct.

### Status Categories
| Category | Evaluates |
|----------|-----------|
| `overall_status` | Combined assessment: SAFE, NEEDS_ATTENTION, REQUIRES_TREATMENT |
| `microbiological_status` | E. coli, coliforms, enterococci, bacteria counts |
| `nitrogen_status` | Ammonia, nitrite, nitrate levels |
| `hardness_status` | GH, KH, pH, TDS, conductivity |
| `metals_status` | Iron, manganese, copper |

### Status Levels
- **SAFE** (green) — All parameters within acceptable range
- **NEEDS_ATTENTION** (yellow) — Some parameters elevated but not dangerous
- **REQUIRES_TREATMENT** (red) — Action required before use

### Recommendations
The analysis engine generates specific recommendations based on parameter values, such as:
- UV sterilization or well chlorination for bacterial contamination
- Iron/manganese filtration systems
- RO water mixing for hardness adjustment
- Water changes for nitrogen compounds

### Frontend Rendering (`renderAnalysis()`)
Displays:
1. Overall status badge with color coding
2. Category status cards with explanations
3. Individual parameter cards (value, target, status indicator)
4. Species compatibility table
5. Treatment tracking section
6. Report notes textarea
7. Action buttons: Print Report, Export PDF, Export Treatments CSV

---

## 5. Species Compatibility

### How It Works
- `renderSpeciesCompatibility()` evaluates each selected species against current water parameters
- Converts mg/L CaCO₃ to °dH for GH/KH comparison
- Checks: pH, GH, KH, TDS, ammonia, nitrite, nitrate, copper

### Compatibility Ratings
| Rating | Meaning |
|--------|---------|
| EXCELLENT | All parameters within optimal breeding range |
| GOOD | Parameters within acceptable range |
| NEEDS_TREATMENT | Some parameters outside range, treatment can fix |
| UNSUITABLE | Water fundamentally incompatible |

### Species Selection
- Checkbox list on dashboard with search
- Selected species stored in `appState.selectedSpecies`
- Custom species added via Add Species dialog

---

## 6. Treatment Tracking

### Treatment Types
- Water Change
- Chemical Dosing
- RO Water Mix
- Aeration
- Filter Media Change
- UV Sterilization
- Well Chlorination
- Other

### Treatment Status Flow
`pending` → `in_progress` → `completed`

### Treatment Features
- **Add Treatment** — Modal dialog with type, description, cost fields
- **Toggle Status** — Cycles through pending → in_progress → completed
- **Delete Treatment** — Removes treatment record
- **Cost Summary** — Shows total cost, average cost, cost by type
- **CSV Export** — Export treatments for a test to CSV file

### Rust Commands
- `save_treatment` — Create new treatment
- `get_treatments_for_test` — List treatments for a test
- `update_treatment` — Update status/details
- `delete_treatment` — Remove treatment

---

## 7. Historical Trends

### Features
- Line chart visualization of any parameter over time
- Parameter selector: pH, GH, KH, TDS, ammonia, nitrite, nitrate, iron, copper
- Date range filtering (From/To date inputs)
- Responsive chart sizing (400px height)
- Uses Chart.js with line chart type

### Implementation (`renderTrendChart()`)
- Sorts tests by date ascending
- Filters by date range if specified
- Maps selected parameter to data array
- Renders Chart.js line chart with tooltips
- Destroys and recreates chart on parameter/date change

---

## 8. Test Comparison

### Features
- Two dropdown selectors populated from all saved tests
- Side-by-side comparison table
- Color-coded delta indicators:
  - **Green (▼)** — Value improved (moved toward safe range)
  - **Red (▲)** — Value worsened
  - **Gray (–)** — No significant change

### Parameters Compared
pH, GH, KH, TDS, conductivity, ammonia, nitrite, nitrate, iron, manganese, copper, E. coli, coliforms, enterococci, bacteria 22°C, bacteria 37°C, turbidity, chlorine

---

## 9. Print & PDF Export

### Print Report (`printAnalysisReport()`)
- Opens in new browser window with auto-triggered print dialog
- Includes:
  - Aqua Analyst logo and branding header
  - Report generation timestamp
  - Overall status and category statuses
  - All parameter values with status indicators
  - Species compatibility table
  - Treatment cards (with costs, without action buttons)
  - Trend chart image (rendered via offscreen canvas)
  - User-typed report notes
- Uses `@page { margin: 15mm; }` for proper print margins
- Rust `open_print_report` command creates a temporary HTML file

### PDF Export (`exportToPDF()`)
- Uses jsPDF + html2canvas
- Native save dialog via `window.__TAURI__.dialog.save()`
- Default filename: `water-test-report-{date}.pdf`
- Saves via Rust `save_pdf_file` command (bypasses Tauri FS scope)
- Multi-page support for long reports

### Report Notes
- Textarea below species compatibility in analysis view
- Content included in both print and PDF exports
- HTML-escaped for safety

---

## 10. Data Import/Export

### CSV Export (`exportToCSV()`)
- Exports all water tests to CSV format
- Uses Tauri save dialog for file location
- Includes all 22 parameters plus metadata

### Treatment CSV Export (`exportTreatmentsToCSV()`)
- Exports treatments for a specific test
- Includes: type, description, status, cost, dates

### Science Direct PDF Import (`importFromScienceDirectPDF()`)
- Parses PDF lab reports from Science Direct Ltd
- Uses PDF.js to extract text
- Regex-based parameter extraction
- Auto-populates new test form with parsed values

### Sample Data (`loadSampleData()`)
- Loads 3 pre-defined sample tests from `sampleData.js`
- Useful for demo/testing purposes

---

## 11. Alerts & Reminders

### Dashboard Alerts (`renderDashboardAlerts()`)
- Appears at top of dashboard view
- **Red alert** — Test overdue (past reminder interval)
- **Yellow alert** — Test upcoming (within 14 days)
- "Record New Test" shortcut button on alert

### Reminder Settings
- Stored in localStorage key `reminderSettings`
- Default: 90-day interval, enabled
- Settings dialog with:
  - Enable/disable checkbox
  - Custom interval input (days)
  - Preset buttons: 30, 60, 90, 180 days

### Functions
- `getReminderSettings()` — Load from localStorage
- `saveReminderSettings()` — Save to localStorage
- `checkTestReminders()` — Compare latest test date against interval
- `showReminderSettingsDialog()` — Modal for editing settings

---

## 12. Custom Species Management

### Add Custom Species (`showAddSpeciesDialog()`)
- Manual entry form with all water parameter fields
- Search function to find species data (placeholder for API integration)
- Saved to localStorage

### Manage Species (`showManageSpeciesDialog()`)
- Lists all custom species with delete option
- Edit functionality (delete and re-add)

### Storage
- `appState.customSpecies` array in memory
- Persisted to `localStorage.customSpecies`
- Merged with built-in species via `getAllSpecies()`

---

## 13. Rust Backend Commands

| Command | Purpose | Returns |
|---------|---------|---------|
| `save_water_test` | Save new water test | `i64` (test ID) |
| `get_all_water_tests` | List all tests | `Vec<WaterTest>` |
| `get_water_test` | Get single test by ID | `WaterTest` |
| `delete_water_test` | Delete test by ID | `()` |
| `analyze_water_test` | Run analysis on test | `WaterAnalysis` |
| `save_treatment` | Create treatment | `i64` (treatment ID) |
| `get_treatments_for_test` | List treatments for test | `Vec<Treatment>` |
| `update_treatment` | Update treatment fields | `()` |
| `delete_treatment` | Delete treatment | `()` |
| `save_pdf_file` | Write PDF bytes to path | `()` |
| `open_print_report` | Create temp HTML & open for print | `()` |

---

## 14. Database Schema

**Location:** `~/Library/Application Support/com.iansfishroom.watertestanalyzer/water_tests.db`

### `water_tests` Table
All required fields from the WaterTest struct, plus `id` (auto-increment) and `created_at` (ISO timestamp).

### `treatments` Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PK | Auto-increment |
| test_id | INTEGER | Foreign key to water_tests |
| treatment_type | TEXT | Type of treatment |
| description | TEXT | Treatment details |
| status | TEXT | pending/in_progress/completed |
| cost | REAL | Optional cost |
| completed_date | TEXT | Optional completion date |
| created_at | TEXT | ISO timestamp |

---

## 15. Water Parameters Reference

### Conversion Formula
- **GH (°dH)** = Total Hardness (mg/L CaCO₃) ÷ 17.848
- **KH (°dH)** = Total Alkalinity (mg/L CaCO₃) ÷ 17.848

### Critical Parameters (Zero Tolerance)
- E. coli, Total Coliforms, Enterococci: must be 0
- Ammonia: must be 0
- Nitrite: must be 0

### Regulatory Limits (Irish Drinking Water)
- Nitrate: <50 mg/L (aquarium target: <40)
- Iron: <0.2 mg/L
- Manganese: <0.05 mg/L
- Turbidity: <1 NTU
- pH: 6.5–9.5

---

## 16. Species Database

41+ built-in species across categories:

### Categories
- **Tetras:** Neon, Cardinal, Rummy Nose, Black Neon, Black Phantom, Ember, Glowlight, Congo, Serpae, Buenos Aires
- **Cichlids:** Angelfish, Discus, Ram, Apistogramma, Kribensis
- **Livebearers:** Guppy, Endler, Platy, Swordtail, Molly
- **Catfish:** Corydoras, Bristlenose Pleco, Otocinclus, Clown Pleco
- **Barbs:** Cherry Barb, Tiger Barb
- **Danios:** Zebra Danio, Celestial Pearl Danio
- **Gouramis:** Dwarf Gourami, Honey Gourami, Pearl Gourami, Sparkling Gourami
- **Rasboras:** Harlequin Rasbora, Chili Rasbora
- **Bettas:** Betta splendens
- **Shrimp:** Cherry Shrimp, Amano Shrimp, Crystal Red Shrimp
- **Snails:** Nerite Snail, Mystery Snail, Assassin Snail
- **Loaches:** Kuhli Loach

Each species includes: optimal pH, GH, KH, TDS ranges, ammonia/nitrite/nitrate tolerances, copper sensitivity, breeding parameters, and care notes.

---

## Frontend Functions Summary

### Core Application
| Function | Description |
|----------|-------------|
| `initEventListeners()` | Sets up all click/change/submit handlers |
| `showView(viewName)` | Switches between app views |
| `loadAllTests()` | Fetches all tests from backend |
| `showNotification()` | Displays toast notification |

### Test Management
| Function | Description |
|----------|-------------|
| `handleFormSubmit()` | Validates and saves new test |
| `showAnalysis(testId)` | Loads and displays test analysis |
| `renderAnalysis()` | Renders full analysis view |
| `renderTestList()` | Renders test list view |
| `updateDashboard()` | Updates dashboard stats/latest test |

### Analysis Components
| Function | Description |
|----------|-------------|
| `createStatusItem()` | Creates status indicator card |
| `getStatusExplanation()` | Generates human-readable status explanation |
| `createParameterCard()` | Creates parameter value display card |
| `evaluateParameter()` | Evaluates single parameter against targets |
| `renderSpeciesCompatibility()` | Builds species compatibility table |

### Print & Export
| Function | Description |
|----------|-------------|
| `printAnalysisReport()` | Generates and opens print report |
| `exportToPDF()` | Generates and saves PDF via native dialog |
| `exportToCSV()` | Exports all tests to CSV |
| `exportTreatmentsToCSV()` | Exports treatments to CSV |

### Treatments
| Function | Description |
|----------|-------------|
| `renderTreatmentCard()` | Renders single treatment card |
| `renderTreatmentSummary()` | Renders cost summary |
| `bindTreatmentEvents()` | Attaches treatment action handlers |
| `showAddTreatmentDialog()` | Opens add treatment modal |

### Trends & Comparison
| Function | Description |
|----------|-------------|
| `renderTrendChart()` | Renders Chart.js trend chart |
| `populateCompareDropdowns()` | Fills comparison test selectors |
| `renderComparison()` | Builds comparison table |

### Alerts & Species
| Function | Description |
|----------|-------------|
| `checkTestReminders()` | Checks if test is due |
| `renderDashboardAlerts()` | Displays alert banners |
| `showReminderSettingsDialog()` | Opens reminder settings modal |
| `showAddSpeciesDialog()` | Opens add species modal |
| `showManageSpeciesDialog()` | Opens manage species modal |
| `loadCustomSpecies()` / `saveCustomSpecies()` | localStorage persistence |

### Data Import
| Function | Description |
|----------|-------------|
| `importFromScienceDirectPDF()` | Parses Science Direct lab PDFs |
| `loadSampleData()` | Loads demo data |
