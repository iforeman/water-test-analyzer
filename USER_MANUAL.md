# Water Test Analyzer - User Manual

**Version:** 1.0.0
**For:** macOS (Intel & Apple Silicon)

---

## Getting Started

### Installation
1. Open the DMG file (`Water Test Analyzer_1.0.0_aarch64.dmg`)
2. Drag "Water Test Analyzer" to your Applications folder
3. On first launch, right-click the app and select "Open" to bypass Gatekeeper (unsigned app)

### First Launch
The app opens to the **Dashboard** view. On first use, it will show:
- "No tests recorded yet" in the Latest Test card
- Total Tests: 0
- The full list of 41+ supported fish species

### Loading Sample Data (Optional)
Click **Sample Data** in the header to load 3 pre-configured water tests. This is useful to explore the app's features before entering your own data.

---

## Recording a Water Test

1. Click **+ New Test** in the header
2. Fill in the form fields:

### Test Information
- **Test Date** — Date the water sample was collected
- **Laboratory** — Name of the lab that performed the test (e.g., "Science Direct Ltd")
- **Sample Location** — Where the sample was taken (e.g., "Well head", "Kitchen tap")

### Microbiological Parameters (Required)
Enter values from your lab report:
- E. coli (CFU/100ml) — Must be 0
- Total Coliforms (CFU/100ml) — Must be 0
- Enterococci (CFU/100ml) — Must be 0
- Bacteria 22°C (CFU/ml) — Target: under 100
- Bacteria 37°C (CFU/ml) — Target: under 20

### Water Chemistry (Required)
- pH — Target: 6.5–7.5
- Conductivity (µS/cm) — Target: 200–800
- TDS (mg/L) — Target: 100–400
- Total Alkalinity (mg/L CaCO₃) — This is your KH value
- Total Hardness (mg/L CaCO₃) — This is your GH value
- Iron (mg/L) — Target: under 0.3
- Manganese (mg/L) — Target: under 0.05
- Nitrate (mg/L) — Target: under 40
- Nitrite (mg/L) — Must be 0
- Chlorine Total & Free (mg/L) — Should be 0 for well water
- Turbidity (NTU) — Target: under 1

### Subcontracted Parameters (Optional)
If your lab provides these, enter them:
- Ammonia (mg/L)
- Copper (mg/L)
- Calcium (mg/L)
- Magnesium (mg/L)
- Phosphate (mg/L)

### Notes
Add any observations about the test conditions, weather, recent well work, etc.

3. Click **Save Test & Analyze** to save and view the analysis

> **Tip:** GH and KH are entered in mg/L CaCO₃ as reported by most labs. The app automatically converts to °dH (German degrees of hardness) for species compatibility checks. The conversion is: 1 °dH = 17.848 mg/L CaCO₃.

---

## Importing from a PDF Lab Report

If you have a PDF lab report from Science Direct Ltd:

1. Click **Import PDF** in the header
2. Select the PDF file
3. The app will extract water parameters from the report
4. Review the auto-populated form and make corrections if needed
5. Click **Save Test & Analyze**

> **Note:** PDF import is optimized for Science Direct Ltd report format. Other lab formats may not parse correctly.

---

## Understanding the Analysis

After saving a test, the Analysis view shows:

### Overall Status
A large coloured badge indicating the overall water condition:
- **SAFE** (green) — Water is suitable for aquarium use
- **NEEDS ATTENTION** (yellow) — Some parameters elevated, monitor closely
- **REQUIRES TREATMENT** (red) — Action required before use

### Category Statuses
Four status cards showing the health of each category:
- **Microbiological** — Bacterial contamination levels
- **Nitrogen Cycle** — Ammonia, nitrite, nitrate
- **Hardness** — GH, KH, pH, TDS
- **Metals** — Iron, manganese, copper

Click any status card to see a detailed explanation of what each status means and why it was assigned.

### Parameter Values
Individual cards showing each measured value against its target range, with colour-coded status indicators.

### Recommendations
Specific action items based on your results, such as:
- "Install UV sterilization system"
- "Mix with RO water to reduce hardness"
- "Add iron removal filter"

### Species Compatibility
A table showing how your water suits each of your selected species. Ratings range from EXCELLENT to UNSUITABLE, with specific issues listed for each species.

---

## Selecting Fish Species

### On the Dashboard
The Species panel shows all 41+ built-in species plus any custom species you've added. Check the box next to each species you keep or plan to keep. Selected species are evaluated in every analysis.

### Adding Custom Species
1. Click **Add Species** in the header
2. Enter the species details:
   - Common name and scientific name
   - Category and difficulty level
   - Water parameter ranges (pH, GH, KH, TDS)
   - Ammonia, nitrite, nitrate tolerances
   - Copper sensitivity
   - Breeding notes
3. Click Save

### Managing Custom Species
Click **Manage** in the header to view, edit, or delete your custom species.

---

## Treatment Tracking

When viewing an analysis, scroll down to the **Treatments** section.

### Adding a Treatment
1. Click **Add Treatment**
2. Select the treatment type:
   - Water Change
   - Chemical Dosing
   - RO Water Mix
   - Aeration
   - Filter Media Change
   - UV Sterilization
   - Well Chlorination
   - Other
3. Enter a description of what you did
4. Enter the cost (optional)
5. Click Save

### Managing Treatments
Each treatment card shows:
- Treatment type and description
- Status badge (Pending / In Progress / Completed)
- Cost if entered
- Action buttons to change status or delete

Click the status button to cycle: Pending → In Progress → Completed.

### Treatment Summary
Below the treatment list, a summary shows:
- Total number of treatments
- Total cost across all treatments
- Average cost per treatment
- Cost breakdown by treatment type

### Exporting Treatments
Click **Export Treatments CSV** to save treatment data as a CSV file.

---

## Historical Trends

1. Click **Trends** in the header
2. Select a parameter from the dropdown (pH, GH, KH, TDS, ammonia, nitrite, nitrate, iron, copper)
3. The chart displays all recorded values over time as a line graph
4. Use the **From** and **To** date fields to filter the date range
5. Hover over data points to see exact values and dates

> **Tip:** Trends require at least 2 saved tests to show meaningful data.

---

## Comparing Tests

1. Click **Compare** in the header
2. Select **Test A** and **Test B** from the dropdowns
3. Click **Compare**
4. A side-by-side table shows all parameters with delta indicators:
   - **Green arrow (▼)** — Value improved (moved toward safe/optimal range)
   - **Red arrow (▲)** — Value worsened
   - **Gray dash (–)** — No significant change

This is useful for evaluating whether treatments or seasonal changes have affected your water quality.

---

## Printing Reports

### Print to Paper/PDF (Browser Print Dialog)
1. Open an analysis (click View Analysis on any test)
2. Optionally type notes in the **Report Notes** text area
3. Click **Print Report**
4. A formatted report opens in a new window with the print dialog
5. The report includes:
   - Aqua Analyst branding and logo
   - Report generation timestamp
   - All status indicators and parameter values
   - Species compatibility results
   - Treatment history with costs
   - Trend chart image
   - Your typed notes

### Export as PDF File
1. Open an analysis
2. Click **Export PDF**
3. Choose a save location and filename in the native save dialog
4. The PDF is saved to your chosen location

---

## Exporting Data

### Export All Tests to CSV
1. Click **Export** in the header
2. Choose a save location
3. All water tests are exported as a CSV file with all parameters

### Export Treatments to CSV
1. Open an analysis
2. Scroll to Treatments section
3. Click **Export Treatments CSV**
4. Choose a save location

---

## Alerts & Reminders

The app tracks when your last water test was performed and reminds you when another is due.

### Dashboard Alerts
When you open the app, the dashboard shows:
- **Red alert** — "Water test is overdue!" (past the reminder interval)
- **Yellow alert** — "Water test due soon" (within 14 days of the interval)
- Each alert includes a **Record New Test** shortcut button

### Configuring Reminders
1. On the dashboard, click **Reminder Settings**
2. Options:
   - **Enable/Disable** — Toggle reminders on or off
   - **Interval** — Set the number of days between tests
   - **Presets** — Quick buttons for 30, 60, 90, or 180 days
3. Click Save

Default setting: 90 days, enabled.

---

## Data Storage

### Where is my data stored?
- **Database:** `~/Library/Application Support/com.iansfishroom.watertestanalyzer/water_tests.db`
- **Custom species:** Browser localStorage (within the app's webview)
- **Reminder settings:** Browser localStorage

### Backing Up Your Data
To back up your data, copy the database file:
```
~/Library/Application Support/com.iansfishroom.watertestanalyzer/water_tests.db
```

### Data Safety
- All data is stored locally on your Mac
- No data is sent to the internet
- The app works completely offline

---

## Keyboard Shortcuts

The app does not currently have keyboard shortcuts. All navigation is via the header buttons and on-screen controls.

---

## Troubleshooting

### App won't open
- Right-click the app and select "Open" (required for unsigned apps on macOS)
- Check that you're running macOS 10.15 (Catalina) or later

### PDF import doesn't work
- Only Science Direct Ltd PDF format is supported
- Ensure the PDF is a text-based PDF, not a scanned image
- Try re-downloading the PDF from the lab

### Analysis shows unexpected results
- Verify that GH and KH values are entered in mg/L CaCO₃ (not °dH)
- Check that decimal points are correct (e.g., 0.3 not 3.0 for iron)
- Zero-tolerance parameters (E. coli, ammonia, nitrite) must be exactly 0

### Charts not showing
- Trends require at least 2 saved tests
- Check that the selected date range includes tests
- Try selecting a different parameter

### PDF export fails
- Ensure you have write permission to the selected save location
- Try saving to a different directory (e.g., Desktop)
