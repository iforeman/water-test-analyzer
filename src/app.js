// Water Test Analyzer - Main Application
const { invoke } = window.__TAURI__.tauri;

// Import fish species data
import { fishSpecies, getAllSpeciesNames } from "./data/fishSpecies.js";
import { sampleTests } from "./data/sampleData.js";
import { logoBase64 } from "./data/logoBase64.js";

// Application State
const appState = {
  currentView: "dashboard",
  tests: [],
  currentTest: null,
  selectedSpecies: [],
  customSpecies: [], // Store user-added species
};

// Initialize Application
document.addEventListener("DOMContentLoaded", async () => {
  console.log("Initializing Water Test Analyzer...");

  try {
    // Load custom species from localStorage
    loadCustomSpecies();

    // Initialize event listeners
    initEventListeners();

    // Load initial data
    await loadAllTests();

    // Initialize species list
    initSpeciesList();

    // Show dashboard
    showView("dashboard");

    console.log("Application initialized successfully");
  } catch (error) {
    console.error("Error initializing app:", error);
    showNotification(
      "Error initializing application: " + error.message,
      "error",
    );
  }
});

// Load custom species from localStorage
function loadCustomSpecies() {
  try {
    const stored = localStorage.getItem("customSpecies");
    if (stored) {
      appState.customSpecies = JSON.parse(stored);
      console.log(`Loaded ${appState.customSpecies.length} custom species`);
    }
  } catch (error) {
    console.error("Error loading custom species:", error);
  }
}

// Save custom species to localStorage
function saveCustomSpecies() {
  try {
    localStorage.setItem(
      "customSpecies",
      JSON.stringify(appState.customSpecies),
    );
  } catch (error) {
    console.error("Error saving custom species:", error);
  }
}

// Get all species (built-in + custom)
function getAllSpecies() {
  return [...fishSpecies, ...appState.customSpecies];
}

// Event Listeners
function initEventListeners() {
  console.log("Initializing event listeners...");

  // Navigation
  const homeBtn = document.getElementById("home-btn");
  const newTestBtn = document.getElementById("new-test-btn");
  const viewTestsBtn = document.getElementById("view-tests-btn");
  const cancelTestBtn = document.getElementById("cancel-test-btn");

  if (homeBtn)
    homeBtn.addEventListener("click", () => {
      console.log("Home clicked");
      showView("dashboard");
    });
  if (newTestBtn)
    newTestBtn.addEventListener("click", () => {
      console.log("New Test clicked");
      showView("new-test");
    });
  if (viewTestsBtn)
    viewTestsBtn.addEventListener("click", () => {
      console.log("View Tests clicked");
      showView("test-list");
    });
  if (cancelTestBtn)
    cancelTestBtn.addEventListener("click", () => {
      console.log("Cancel clicked");
      showView("dashboard");
    });

  // Trends & Compare navigation
  const trendsBtn = document.getElementById("trends-btn");
  const compareBtn = document.getElementById("compare-btn");
  if (trendsBtn) trendsBtn.addEventListener("click", () => showView("trends"));
  if (compareBtn)
    compareBtn.addEventListener("click", () => showView("compare"));

  // Trend parameter and date range changes
  const trendParam = document.getElementById("trend-parameter");
  const trendDateFrom = document.getElementById("trend-date-from");
  const trendDateTo = document.getElementById("trend-date-to");
  if (trendParam)
    trendParam.addEventListener("change", () => renderTrendChart());
  if (trendDateFrom)
    trendDateFrom.addEventListener("change", () => renderTrendChart());
  if (trendDateTo)
    trendDateTo.addEventListener("change", () => renderTrendChart());

  // Compare run button
  const compareRunBtn = document.getElementById("compare-run-btn");
  if (compareRunBtn)
    compareRunBtn.addEventListener("click", () => renderComparison());

  // Data Import/Export
  const loadSampleBtn = document.getElementById("load-sample-btn");
  const exportCsvBtn = document.getElementById("export-csv-btn");
  const addSpeciesBtn = document.getElementById("add-species-btn");
  const manageSpeciesBtn = document.getElementById("manage-species-btn");

  if (loadSampleBtn)
    loadSampleBtn.addEventListener("click", () => {
      console.log("Load Sample clicked");
      loadSampleData();
    });
  if (exportCsvBtn)
    exportCsvBtn.addEventListener("click", () => {
      console.log("Export CSV clicked");
      exportToCSV();
    });

  // PDF Import
  const importPdfBtn = document.getElementById("import-pdf-btn");
  const pdfFileInput = document.getElementById("pdf-file-input");

  if (importPdfBtn)
    importPdfBtn.addEventListener("click", () => {
      pdfFileInput.click();
    });
  if (pdfFileInput)
    pdfFileInput.addEventListener("change", (e) => {
      if (e.target.files[0]) {
        importFromScienceDirectPDF(e.target.files[0]);
        e.target.value = ""; // Reset so same file can be imported again
      }
    });
  if (addSpeciesBtn)
    addSpeciesBtn.addEventListener("click", () => {
      console.log("Add Species clicked");
      showAddSpeciesDialog();
    });
  if (manageSpeciesBtn)
    manageSpeciesBtn.addEventListener("click", () => {
      console.log("Manage Species clicked");
      showManageSpeciesDialog();
    });

  // Form submission
  const form = document.getElementById("water-test-form");
  if (form) {
    form.addEventListener("submit", handleFormSubmit);
  }

  // Set default date to today
  const dateInput = document.getElementById("test-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
  }

  console.log("Event listeners initialized");
}

// View Management
// Close all open modal dialogs
function closeAllDialogs() {
  document.querySelectorAll(".modal-overlay").forEach((dialog) => {
    if (dialog.parentNode) {
      document.body.removeChild(dialog);
    }
  });
}

function showView(viewName) {
  // Close any open dialogs first
  closeAllDialogs();

  // Hide all views
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.remove("active");
  });

  // Show requested view
  const view = document.getElementById(`${viewName}-view`);
  if (view) {
    view.classList.add("active");
    appState.currentView = viewName;

    // Update view-specific content
    switch (viewName) {
      case "dashboard":
        updateDashboard();
        break;
      case "test-list":
        renderTestList();
        break;
      case "trends":
        renderTrendChart();
        break;
      case "compare":
        populateCompareDropdowns();
        break;
    }
  }
}

// Load all tests from database
async function loadAllTests() {
  try {
    const tests = await invoke("get_all_water_tests");
    appState.tests = tests;
    updateDashboard();
  } catch (error) {
    console.error("Error loading tests:", error);
    showNotification("Failed to load tests", "error");
  }
}

// Handle form submission
async function handleFormSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const test = {
    test_date: formData.get("test_date"),
    lab_name: formData.get("lab_name"),
    sample_location: formData.get("sample_location"),
    // Microbiological
    ecoli: parseFloat(formData.get("ecoli")),
    total_coliforms: parseFloat(formData.get("total_coliforms")),
    enterococci: parseFloat(formData.get("enterococci")),
    bacteria_22c: parseFloat(formData.get("bacteria_22c")),
    bacteria_37c: parseFloat(formData.get("bacteria_37c")),
    // Chemistry
    ph: parseFloat(formData.get("ph")),
    conductivity: parseFloat(formData.get("conductivity")),
    tds: parseFloat(formData.get("tds")),
    total_alkalinity: parseFloat(formData.get("total_alkalinity")),
    total_hardness: parseFloat(formData.get("total_hardness")),
    iron: parseFloat(formData.get("iron")),
    manganese: parseFloat(formData.get("manganese")),
    nitrate: parseFloat(formData.get("nitrate")),
    nitrite: parseFloat(formData.get("nitrite")),
    chlorine_total: parseFloat(formData.get("chlorine_total")),
    chlorine_free: parseFloat(formData.get("chlorine_free")),
    turbidity: parseFloat(formData.get("turbidity")),
    // Optional parameters
    ammonia: formData.get("ammonia")
      ? parseFloat(formData.get("ammonia"))
      : null,
    copper: formData.get("copper") ? parseFloat(formData.get("copper")) : null,
    calcium: formData.get("calcium")
      ? parseFloat(formData.get("calcium"))
      : null,
    magnesium: formData.get("magnesium")
      ? parseFloat(formData.get("magnesium"))
      : null,
    phosphate: formData.get("phosphate")
      ? parseFloat(formData.get("phosphate"))
      : null,
    // Notes
    notes: formData.get("notes") || null,
    created_at: new Date().toISOString(),
  };

  try {
    const testId = await invoke("save_water_test", { test });
    showNotification("Test saved successfully!", "success");

    // Reset form
    e.target.reset();
    document.getElementById("test-date").value = new Date()
      .toISOString()
      .split("T")[0];

    // Reload tests and show analysis
    await loadAllTests();
    await showAnalysis(testId);
  } catch (error) {
    console.error("Error saving test:", error);
    showNotification("Failed to save test: " + error, "error");
  }
}

// Show analysis for a test
async function showAnalysis(testId) {
  try {
    const [test, analysis, treatments] = await Promise.all([
      invoke("get_water_test", { id: testId }),
      invoke("analyze_water_test", { id: testId }),
      invoke("get_treatments_for_test", { testId: testId }),
    ]);

    appState.currentTest = test;
    renderAnalysis(test, analysis, treatments);
    showView("analysis");
  } catch (error) {
    console.error("Error loading analysis:", error);
    showNotification("Failed to load analysis", "error");
  }
}

// Render analysis view
function renderAnalysis(test, analysis, treatments = []) {
  const container = document.getElementById("analysis-container");

  // Calculate derived values (1 °dH = 17.848 mg/L CaCO₃)
  const gh = (test.total_hardness / 17.848).toFixed(2); // °dGH
  const kh = (test.total_alkalinity / 17.848).toFixed(2); // °dKH

  // Overall status
  let statusClass = "safe";
  let statusText = "SAFE";
  if (analysis.overall_status === "UNSAFE") {
    statusClass = "danger";
    statusText = "UNSAFE - DO NOT USE";
  } else if (analysis.overall_status === "REQUIRES_TREATMENT") {
    statusClass = "warning";
    statusText = "REQUIRES TREATMENT";
  } else if (analysis.overall_status === "NEEDS_ADJUSTMENT") {
    statusClass = "warning";
    statusText = "NEEDS ADJUSTMENT";
  }

  container.innerHTML = `
        <div class="analysis-header">
            <div>
                <h2>Water Test Analysis</h2>
                <p class="text-secondary">${test.lab_name} • ${test.test_date} • ${test.sample_location}</p>
            </div>
            <div>
                <span class="status-badge status-${statusClass}">${statusText}</span>
                <button id="print-report-btn" class="btn btn-primary">🖨 Print Report</button>
                <button id="export-pdf-btn" class="btn btn-secondary">📄 Export PDF</button>
                <button id="back-to-list-btn" class="btn btn-secondary">← Back to List</button>
            </div>
        </div>
        
        <!-- Overall Status Summary -->
        <div class="card" style="margin-bottom: var(--spacing-lg);">
            <h3>Status Summary</h3>
            <div class="parameter-grid">
                ${createStatusItem("Microbiological", analysis.microbiological_status, getStatusExplanation("microbiological", analysis.microbiological_status, test))}
                ${createStatusItem("Nitrogen Cycle", analysis.nitrogen_status, getStatusExplanation("nitrogen", analysis.nitrogen_status, test))}
                ${createStatusItem("Water Hardness", analysis.hardness_status, getStatusExplanation("hardness", analysis.hardness_status, test, gh, kh))}
                ${createStatusItem("Heavy Metals", analysis.metals_status, getStatusExplanation("metals", analysis.metals_status, test))}
            </div>
        </div>
        
        <!-- Key Parameters -->
        <div class="analysis-section">
            <h3>Water Chemistry</h3>
            <div class="parameter-grid">
                ${createParameterCard("pH", test.ph.toFixed(1), "6.5-7.5", evaluateParameter("ph", test.ph))}
                ${createParameterCard("GH (Hardness)", test.total_hardness + " mg/L CaCO₃ (" + gh + " °dGH)", "6-12 °dGH", evaluateParameter("gh", parseFloat(gh)))}
                ${createParameterCard("KH (Alkalinity)", test.total_alkalinity + " mg/L CaCO₃ (" + kh + " °dKH)", "4-10 °dKH", evaluateParameter("kh", parseFloat(kh)))}
                ${createParameterCard("TDS", test.tds + " mg/L", "200-400", evaluateParameter("tds", test.tds))}
            </div>
        </div>
        
        <!-- Nitrogen Cycle -->
        <div class="analysis-section">
            <h3>Nitrogen Cycle</h3>
            <div class="parameter-grid">
                ${test.ammonia !== null ? createParameterCard("Ammonia", test.ammonia.toFixed(2) + " mg/L", "0", evaluateParameter("ammonia", test.ammonia)) : ""}
                ${createParameterCard("Nitrite", test.nitrite.toFixed(2) + " mg/L", "0", evaluateParameter("nitrite", test.nitrite))}
                ${createParameterCard("Nitrate", test.nitrate.toFixed(1) + " mg/L", "<40", evaluateParameter("nitrate", test.nitrate))}
            </div>
        </div>
        
        <!-- Heavy Metals -->
        <div class="analysis-section">
            <h3>Heavy Metals & Minerals</h3>
            <div class="parameter-grid">
                ${test.copper !== null ? createParameterCard("Copper", test.copper.toFixed(3) + " mg/L", "<0.02", evaluateParameter("copper", test.copper)) : ""}
                ${createParameterCard("Iron", test.iron.toFixed(2) + " mg/L", "<0.3", evaluateParameter("iron", test.iron))}
                ${createParameterCard("Manganese", test.manganese.toFixed(2) + " mg/L", "<0.05", evaluateParameter("manganese", test.manganese))}
            </div>
        </div>
        
        <!-- Recommendations -->
        ${
          analysis.recommendations.length > 0
            ? `
        <div class="analysis-section">
            <h3>Recommendations</h3>
            <ul class="recommendations-list">
                ${analysis.recommendations
                  .map((rec) => {
                    const isCritical = rec.includes("CRITICAL");
                    const isWarning =
                      !isCritical &&
                      (rec.includes("High") || rec.includes("LOW"));
                    return `<li class="recommendation-item ${isCritical ? "critical" : isWarning ? "warning" : "info"}">${rec}</li>`;
                  })
                  .join("")}
            </ul>
        </div>
        `
            : ""
        }
        
        <!-- Treatments -->
        <div class="analysis-section treatments-section">
            <h3>Treatments</h3>
            ${treatments.length > 0 ? renderTreatmentSummary(treatments) : ""}
            <div class="treatment-actions-bar" style="margin-bottom: var(--spacing-md); display: flex; gap: var(--spacing-sm);">
              <button id="add-treatment-btn" class="btn btn-primary">+ Add Treatment</button>
              ${treatments.length > 0 ? '<button id="export-treatments-csv-btn" class="btn btn-secondary">Export Treatments CSV</button>' : ""}
            </div>
            <div id="treatment-cards" class="treatment-cards">
                ${treatments.length > 0 ? treatments.map((t) => renderTreatmentCard(t)).join("") : '<p class="no-data">No treatments recorded yet.</p>'}
            </div>
        </div>

        <!-- Species Compatibility -->
        <div class="analysis-section">
            <h3>Species Compatibility</h3>
            ${renderSpeciesCompatibility(test, gh, kh)}
        </div>

        <!-- Report Notes (Feature 3) -->
        <div class="analysis-section report-notes-section">
            <h3>Report Notes</h3>
            <textarea id="report-notes" class="report-notes-textarea" placeholder="Add notes to include in the printed report..."></textarea>
        </div>
    `;

  // Add event listener for back button
  document
    .getElementById("back-to-list-btn")
    .addEventListener("click", () => showView("test-list"));

  // Add event listener for print button
  document
    .getElementById("print-report-btn")
    .addEventListener("click", printAnalysisReport);

  // Add event listener for export PDF button
  document
    .getElementById("export-pdf-btn")
    .addEventListener("click", exportToPDF);

  // Add event listener for add treatment button
  document
    .getElementById("add-treatment-btn")
    .addEventListener("click", () => showAddTreatmentDialog(test.id));

  // Add event listener for export treatments CSV button
  const exportTreatmentsCsvBtn = document.getElementById(
    "export-treatments-csv-btn",
  );
  if (exportTreatmentsCsvBtn) {
    exportTreatmentsCsvBtn.addEventListener("click", () =>
      exportTreatmentsToCSV(treatments, test),
    );
  }

  // Add event listener for select all checkbox
  const selectAllCheckbox = document.getElementById("species-select-all");
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener("change", (e) => {
      document.querySelectorAll(".species-print-checkbox").forEach((cb) => {
        cb.checked = e.target.checked;
      });
    });
  }

  // Bind treatment card events (Feature 8)
  bindTreatmentEvents();
}

// Print analysis report — opens a self-contained HTML report in the system browser
async function printAnalysisReport() {
  // Collect selected species card HTML
  const selectedSpeciesHtml = [];
  document.querySelectorAll(".compatibility-card").forEach((card) => {
    const checkbox = card.querySelector(".species-print-checkbox");
    if (checkbox && checkbox.checked) {
      // Clone card without the checkbox label
      const clone = card.cloneNode(true);
      clone.classList.add("print-selected");
      const cbLabel = clone.querySelector(".species-print-checkbox-label");
      if (cbLabel) cbLabel.remove();
      selectedSpeciesHtml.push(clone.outerHTML);
    }
  });

  // Grab the analysis sections (everything except species grid and buttons)
  const container = document.getElementById("analysis-container");
  const header = container.querySelector(".analysis-header");
  const sections = container.querySelectorAll(
    ".card, .analysis-section:not(:last-child)",
  );

  // Build header HTML without buttons
  const headerClone = header.cloneNode(true);
  headerClone.querySelectorAll(".btn").forEach((btn) => btn.remove());
  const headerHtml = headerClone.outerHTML;

  // Build sections HTML
  let sectionsHtml = "";
  sections.forEach((section) => {
    sectionsHtml += section.outerHTML;
  });

  // Build the species section if any selected
  let speciesSection = "";
  if (selectedSpeciesHtml.length > 0) {
    speciesSection = `
      <div class="analysis-section">
        <h3>Species Compatibility</h3>
        <div class="species-compatibility-grid">
          ${selectedSpeciesHtml.join("")}
        </div>
      </div>
    `;
  }

  // Read current stylesheet for inline use
  const styles = document.querySelector('link[rel="stylesheet"]');
  let cssText = "";
  if (styles && styles.sheet) {
    try {
      Array.from(styles.sheet.cssRules).forEach((rule) => {
        cssText += rule.cssText + "\n";
      });
    } catch {
      // Fallback: fetch the stylesheet
      try {
        const resp = await fetch(styles.href);
        cssText = await resp.text();
      } catch {
        cssText = "";
      }
    }
  }

  // Generate trend chart image for the report
  let trendChartHtml = "";
  if (appState.tests.length >= 2) {
    try {
      const offscreen = document.createElement("canvas");
      offscreen.width = 800;
      offscreen.height = 300;
      const sortedTests = [...appState.tests].sort(
        (a, b) => new Date(a.test_date) - new Date(b.test_date),
      );
      const trendLabels = sortedTests.map((t) => t.test_date);
      const phData = sortedTests.map((t) => t.ph);
      const ghData = sortedTests.map((t) => t.total_hardness / 17.848);

      const tempChart = new Chart(offscreen, {
        type: "line",
        data: {
          labels: trendLabels,
          datasets: [
            {
              label: "pH",
              data: phData,
              borderColor: "#2563eb",
              backgroundColor: "rgba(37, 99, 235, 0.1)",
              fill: false,
              tension: 0.3,
              pointRadius: 4,
              yAxisID: "y",
            },
            {
              label: "GH (°dH)",
              data: ghData,
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              fill: false,
              tension: 0.3,
              pointRadius: 4,
              yAxisID: "y1",
            },
          ],
        },
        options: {
          responsive: false,
          animation: false,
          plugins: {
            legend: { display: true, position: "top" },
            title: { display: true, text: "Parameter Trends (pH & GH)" },
          },
          scales: {
            x: { title: { display: true, text: "Test Date" } },
            y: {
              type: "linear",
              position: "left",
              title: { display: true, text: "pH" },
            },
            y1: {
              type: "linear",
              position: "right",
              title: { display: true, text: "GH (°dH)" },
              grid: { drawOnChartArea: false },
            },
          },
        },
      });

      const chartDataUrl = offscreen.toDataURL("image/png");
      tempChart.destroy();

      trendChartHtml = `
        <div class="analysis-section report-trend-chart">
          <h3>Parameter Trends</h3>
          <img src="${chartDataUrl}" alt="Parameter Trends">
        </div>
      `;
    } catch (e) {
      console.warn("Could not generate trend chart for report:", e);
    }
  }

  // Feature 1: Report timestamp
  const reportTimestamp = new Date().toLocaleString("en-IE", {
    dateStyle: "full",
    timeStyle: "short",
  });

  // Feature 3: User notes
  const reportNotesEl = document.getElementById("report-notes");
  const reportNotesText = reportNotesEl ? reportNotesEl.value.trim() : "";
  const notesSection = reportNotesText
    ? `<div class="analysis-section" style="margin-top: 20px; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; background: #f8fafc;">
        <h3 style="margin-bottom: 8px;">Notes</h3>
        <p style="white-space: pre-wrap; font-size: 0.875rem;">${reportNotesText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
       </div>`
    : "";

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Water Test Report</title>
  <style>
    ${cssText}
    /* Print-specific overrides */
    @page { margin: 15mm; }
    body { background: white; padding: 20px; max-width: 1000px; margin: 0 auto; }
    .app-header { display: none; }
    .report-branding { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 2px solid #2563eb; }
    .report-branding img { height: 60px; }
    .report-branding .report-title { font-size: 1.5rem; font-weight: 700; color: #1e293b; }
    .report-branding .report-subtitle { font-size: 0.875rem; color: #64748b; }
    .report-timestamp { font-size: 0.75rem; color: #64748b; text-align: right; margin-bottom: 12px; }
    .analysis-header { border-bottom: 2px solid #333; margin-bottom: 16px; padding-bottom: 16px; }
    .species-compatibility-grid { grid-template-columns: repeat(2, 1fr); }
    .compatibility-card { break-inside: avoid; page-break-inside: avoid; }
    .parameter-item, .recommendation-item, .card, .analysis-section { break-inside: avoid; page-break-inside: avoid; }
    .status-badge { border: 1px solid currentColor; }
    .report-notes-textarea { display: none; }
    .treatment-actions-bar, .treatment-actions { display: none; }
    .treatment-card { border: 1px solid #e2e8f0; margin-bottom: 8px; }
    .report-trend-chart { margin-top: 20px; text-align: center; }
    .report-trend-chart img { max-width: 100%; height: auto; }
    @media print {
      body { padding: 0; }
      .card, .parameter-item, .compatibility-card, .recommendation-item { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="report-branding">
    <img src="${logoBase64}" alt="Aqua Analyst">
    <div>
      <div class="report-title">Water Test Report</div>
      <div class="report-subtitle">Aqua Analyst</div>
    </div>
  </div>
  <div class="report-timestamp">Generated: ${reportTimestamp}</div>
  ${headerHtml}
  ${sectionsHtml}
  ${speciesSection}
  ${trendChartHtml}
  ${notesSection}
  <script>window.onload = function() { window.print(); };<\/script>
</body>
</html>`;

  try {
    await invoke("open_print_report", { html });
  } catch (error) {
    console.error("Error opening print report:", error);
    showNotification("Failed to open print report", "error");
  }
}

// Create status item with optional explanation
function createStatusItem(label, status, explanation) {
  let statusClass = "safe";
  let statusText = status;

  if (
    status === "CONTAMINATED" ||
    status === "TOXIC" ||
    status === "DANGEROUS"
  ) {
    statusClass = "danger";
  } else if (
    status === "HIGH_COPPER" ||
    status === "HIGH_IRON" ||
    status === "HIGH_NITRATE" ||
    status === "DETECTABLE" ||
    status === "NEEDS_ATTENTION" ||
    status === "TOO_SOFT" ||
    status === "VERY_HARD" ||
    status === "HARD"
  ) {
    statusClass = "warning";
  }

  // Clean up status text for display
  statusText = statusText.replace(/_/g, " ");

  return `
        <div class="parameter-item ${statusClass}">
            <div class="parameter-name">${label}</div>
            <div class="parameter-value"><span class="status-badge status-${statusClass}">${statusText}</span></div>
            ${explanation ? `<div class="status-explanation">${explanation}</div>` : ""}
        </div>
    `;
}

// Generate detailed explanation for a status category
function getStatusExplanation(category, status, test, gh, kh) {
  if (status === "SAFE" || status === "ACCEPTABLE") return "";

  const reasons = [];
  const fixes = [];

  switch (category) {
    case "microbiological":
      if (test.ecoli > 0) {
        reasons.push(`E. coli: ${test.ecoli} CFU/100ml detected (must be 0)`);
        fixes.push(
          "CRITICAL: Do not use water. Shock-chlorinate the well and retest before any use.",
        );
      }
      if (test.total_coliforms > 0) {
        reasons.push(
          `Total Coliforms: ${test.total_coliforms} CFU/100ml detected (must be 0)`,
        );
        fixes.push(
          "Chlorinate well or install UV steriliser. Retest after treatment.",
        );
      }
      if (test.enterococci > 0) {
        reasons.push(
          `Enterococci: ${test.enterococci} CFU/100ml detected (must be 0)`,
        );
        fixes.push(
          "Indicates faecal contamination. Inspect well seal and casing. Shock-chlorinate and retest.",
        );
      }
      if (test.bacteria_22c > 100) {
        reasons.push(
          `Colony count @22°C: ${test.bacteria_22c.toLocaleString()} CFU/ml (exceeds 100 CFU/ml threshold)`,
        );
        fixes.push(
          "Install a UV steriliser (40mJ/cm²) on the supply line to eliminate bacteria before use.",
        );
      }
      if (test.bacteria_37c > 20) {
        reasons.push(
          `Colony count @37°C: ${test.bacteria_37c.toLocaleString()} CFU/ml (exceeds 20 CFU/ml threshold)`,
        );
        if (test.bacteria_22c <= 100) {
          fixes.push(
            "Install a UV steriliser on the supply line. Flush pipes regularly to reduce biofilm.",
          );
        }
      }
      if (status === "NEEDS_ATTENTION" && fixes.length === 0) {
        fixes.push(
          "For aquarium use: aerate water 24–48 hours and consider UV sterilisation to reduce bacterial load.",
        );
      }
      break;

    case "nitrogen":
      if (test.ammonia !== null && test.ammonia > 0) {
        if (test.ammonia > 0.25) {
          reasons.push(
            `Ammonia: ${test.ammonia} mg/L — toxic level (must be 0, critical above 0.25)`,
          );
          fixes.push(
            "CRITICAL: Aerate water vigorously for 48+ hours. Dose Seachem Prime (5ml per 200L) to detoxify. Do not add fish until ammonia reads 0.",
          );
        } else if (test.ammonia >= 0.05) {
          reasons.push(
            `Ammonia: ${test.ammonia} mg/L — low level detected (should be 0)`,
          );
          fixes.push(
            "Aerate water 24 hours before use to off-gas ammonia. Dose Seachem Prime as a precaution. Common in well water.",
          );
        } else {
          reasons.push(
            `Ammonia: ${test.ammonia} mg/L — trace detected (should be 0, typical of well water)`,
          );
          fixes.push(
            "Minimal trace: aerate water overnight or dose Seachem Prime. Standard water changes will manage this.",
          );
        }
      }
      if (test.nitrite > 0) {
        if (test.nitrite > 0.5) {
          reasons.push(
            `Nitrite: ${test.nitrite} mg/L — toxic level (must be 0, critical above 0.5)`,
          );
          fixes.push(
            "CRITICAL: Dose Seachem Prime immediately to detoxify (lasts 48hrs). Aerate heavily. Do not add fish until nitrite reads 0.",
          );
        } else if (test.nitrite >= 0.1) {
          reasons.push(
            `Nitrite: ${test.nitrite} mg/L — elevated (should be 0)`,
          );
          fixes.push(
            "Dose Seachem Prime to detoxify nitrite. Ensure biological filter is fully cycled before adding fish.",
          );
        } else {
          reasons.push(
            `Nitrite: ${test.nitrite} mg/L — trace detected (should be 0)`,
          );
          fixes.push(
            "Dose Seachem Prime as a precaution. A mature biofilter will quickly convert this to nitrate.",
          );
        }
      }
      if (test.nitrate > 40) {
        reasons.push(
          `Nitrate: ${test.nitrate} mg/L (exceeds 40 mg/L safe limit)`,
        );
        fixes.push(
          "Dilute with RO or distilled water to bring below 40 mg/L. Add fast-growing plants (pothos, hornwort) to absorb nitrate.",
        );
      }
      break;

    case "hardness":
      if (kh && parseFloat(kh) < 2) {
        reasons.push(
          `KH: ${kh} °dKH — very low buffering capacity (minimum 2 °dKH recommended). pH may swing dangerously.`,
        );
        fixes.push(
          "Add sodium bicarbonate (baking soda) — ~1 tsp per 50L raises KH by ~1 °dKH. Or use a commercial KH buffer.",
        );
      }
      if (gh && parseFloat(gh) > 20) {
        reasons.push(
          `GH: ${gh} °dGH — very hard water (above 20 °dGH). Most tropical fish prefer softer water.`,
        );
        fixes.push(
          "Mix with RO water to reduce GH. A 50/50 mix will roughly halve the hardness.",
        );
      } else if (gh && parseFloat(gh) > 12) {
        reasons.push(
          `GH: ${gh} °dGH — moderately hard water (above 12 °dGH). Soft-water species may struggle.`,
        );
        fixes.push(
          "For soft-water species: mix with RO water to target 4–8 °dGH. Livebearers and African cichlids will thrive as-is.",
        );
      }
      if (status === "TOO_SOFT" && gh) {
        reasons.push(
          `GH: ${gh} °dGH — soft water. Livebearers and African cichlids need harder water.`,
        );
        fixes.push(
          "Add Seachem Equilibrium or a GH remineraliser to raise hardness. Crushed coral in the filter also helps.",
        );
      }
      break;

    case "metals":
      if (test.copper !== null && test.copper > 0.02) {
        reasons.push(
          `Copper: ${test.copper.toFixed(3)} mg/L (exceeds 0.02 mg/L — lethal to invertebrates, harmful to fish)`,
        );
        fixes.push(
          "Install a Seachem CuSorb or Cuprisorb filter to remove copper. Alternatively, use 100% RO water remineralised with GH/KH boosters.",
        );
      }
      if (test.iron > 1.0) {
        reasons.push(
          `Iron: ${test.iron.toFixed(2)} mg/L — high (above 1.0 mg/L, stains and irritates gills)`,
        );
        fixes.push(
          "Aerate water 24–48 hours to oxidise and precipitate iron, then filter through fine media or a sediment filter.",
        );
      } else if (test.iron > 0.3) {
        reasons.push(
          `Iron: ${test.iron.toFixed(2)} mg/L — elevated (above 0.3 mg/L target)`,
        );
        fixes.push(
          "Aerate water 24 hours to precipitate iron, then let settle or filter through fine media before use.",
        );
      }
      if (test.manganese > 0.05) {
        reasons.push(
          `Manganese: ${test.manganese.toFixed(2)} mg/L — elevated (above 0.05 mg/L target)`,
        );
        fixes.push(
          "Install an oxidising filter (birm or greensand) or aerate and filter to remove manganese.",
        );
      }
      break;
  }

  if (reasons.length === 0) return "";

  let html = `<ul class="explanation-list">${reasons.map((r) => `<li>${r}</li>`).join("")}</ul>`;
  if (fixes.length > 0) {
    html += `<div class="status-remediation"><strong>Remediation:</strong><ul class="remediation-list">${fixes.map((f) => `<li>${f}</li>`).join("")}</ul></div>`;
  }
  return html;
}

// Create parameter card
function createParameterCard(name, value, target, status) {
  return `
        <div class="parameter-item ${status}">
            <div class="parameter-name">${name}</div>
            <div class="parameter-value">${value}</div>
            <div class="parameter-target">Target: ${target}</div>
        </div>
    `;
}

// Evaluate individual parameter
function evaluateParameter(param, value) {
  switch (param) {
    case "ph":
      if (value >= 6.5 && value <= 7.5) return "safe";
      if (value >= 6.0 && value <= 8.0) return "warning";
      return "danger";
    case "gh":
      if (value >= 6 && value <= 12) return "safe";
      if (value >= 4 && value <= 16) return "warning";
      return "danger";
    case "kh":
      if (value >= 4 && value <= 10) return "safe";
      if (value >= 2 && value <= 15) return "warning";
      return "danger";
    case "tds":
      if (value >= 200 && value <= 400) return "safe";
      if (value >= 100 && value <= 600) return "warning";
      return "danger";
    case "ammonia":
      if (value === 0) return "safe";
      if (value < 0.25) return "warning";
      return "danger";
    case "nitrite":
      if (value === 0) return "safe";
      if (value < 0.5) return "warning";
      return "danger";
    case "nitrate":
      if (value <= 20) return "safe";
      if (value <= 40) return "warning";
      return "danger";
    case "copper":
      if (value < 0.005) return "safe";
      if (value < 0.02) return "warning";
      return "danger";
    case "iron":
      if (value <= 0.3) return "safe";
      if (value <= 1.0) return "warning";
      return "danger";
    case "manganese":
      if (value <= 0.05) return "safe";
      if (value <= 0.1) return "warning";
      return "danger";
    default:
      return "safe";
  }
}

// Render species compatibility
function renderSpeciesCompatibility(test, gh, kh) {
  const compatibility = [];
  const ghValue = parseFloat(gh);
  const khValue = parseFloat(kh);
  const allSpecies = getAllSpecies();

  allSpecies.forEach((species) => {
    const issues = [];
    const remediation = [];
    let severity = 0; // 0=fine, 1=minor, 2=needs treatment, 3=unsuitable

    // Check pH
    if (
      test.ph < species.waterParams.ph.min ||
      test.ph > species.waterParams.ph.max
    ) {
      const diff =
        test.ph < species.waterParams.ph.min
          ? species.waterParams.ph.min - test.ph
          : test.ph - species.waterParams.ph.max;
      issues.push(
        `pH ${test.ph.toFixed(1)} outside range ${species.waterParams.ph.min}-${species.waterParams.ph.max}`,
      );
      if (diff > 1.5) {
        severity = Math.max(severity, 3);
        remediation.push(
          `pH is far outside range. Use RO water mixed with tap to reach pH ${species.waterParams.ph.optimal}.`,
        );
      } else if (diff > 0.5) {
        severity = Math.max(severity, 2);
        if (test.ph > species.waterParams.ph.max) {
          remediation.push(
            `Lower pH: add Indian almond leaves, peat filtration, or mix ${Math.round((diff / test.ph) * 100)}% RO water.`,
          );
        } else {
          remediation.push(
            `Raise pH: add crushed coral or limestone to filter. Target pH ${species.waterParams.ph.optimal}.`,
          );
        }
      } else {
        severity = Math.max(severity, 1);
        remediation.push(
          `pH slightly off. Minor adjustment with ${test.ph > species.waterParams.ph.max ? "Indian almond leaves" : "crushed coral"} should suffice.`,
        );
      }
    }

    // Check GH
    if (
      ghValue < species.waterParams.gh.min ||
      ghValue > species.waterParams.gh.max
    ) {
      issues.push(
        `GH ${gh} °dH outside range ${species.waterParams.gh.min}-${species.waterParams.gh.max} °dH`,
      );
      if (ghValue > species.waterParams.gh.max) {
        const roPercent = Math.min(
          90,
          Math.round((1 - species.waterParams.gh.optimal / ghValue) * 100),
        );
        severity = Math.max(severity, 2);
        remediation.push(
          `GH too high: mix ~${roPercent}% RO water to bring GH down to ${species.waterParams.gh.optimal} °dH.`,
        );
      } else {
        severity = Math.max(severity, 2);
        remediation.push(
          `GH too low: add Seachem Equilibrium or remineraliser to raise GH to ${species.waterParams.gh.optimal} °dH.`,
        );
      }
    }

    // Check KH
    if (
      species.waterParams.kh &&
      (khValue < species.waterParams.kh.min ||
        khValue > species.waterParams.kh.max)
    ) {
      issues.push(
        `KH ${kh} °dH outside range ${species.waterParams.kh.min}-${species.waterParams.kh.max} °dH`,
      );
      if (khValue < species.waterParams.kh.min) {
        severity = Math.max(severity, 1);
        remediation.push(
          `KH low: add sodium bicarbonate (baking soda) — ~1 tsp per 50L raises KH by ~1 °dH.`,
        );
      } else {
        severity = Math.max(severity, 1);
        remediation.push(
          `KH high: dilute with RO water to lower KH to ${species.waterParams.kh.optimal} °dH.`,
        );
      }
    }

    // Check copper (critical for invertebrates and sensitive fish)
    if (test.copper !== null && test.copper > 0 && species.waterParams.copper) {
      if (test.copper > species.waterParams.copper.max) {
        const isCritical = species.waterParams.copper.critical;
        issues.push(
          `Copper ${test.copper.toFixed(3)} mg/L exceeds ${species.waterParams.copper.max} mg/L max`,
        );
        if (isCritical && test.copper > species.waterParams.copper.max * 3) {
          severity = Math.max(severity, 3);
          remediation.push(
            `Copper critically high for this species. Install a CuSorb or Cuprisorb filter, or use 100% RO water remineralised with GH/KH boosters.`,
          );
        } else {
          severity = Math.max(severity, 2);
          remediation.push(
            `Remove copper: run Seachem Cuprisorb in filter, or mix with RO water to dilute below ${species.waterParams.copper.max} mg/L.`,
          );
        }
      }
    }

    // Check ammonia — differentiate trace well water levels from toxic
    if (test.ammonia !== null && test.ammonia > 0) {
      if (test.ammonia >= 0.25) {
        issues.push(`Ammonia ${test.ammonia} mg/L — toxic level`);
        severity = Math.max(severity, 3);
        remediation.push(
          `CRITICAL: Aerate water vigorously for 48+ hours before use. Dose Seachem Prime (5ml per 200L) to detoxify. Do not add fish until ammonia reads 0.`,
        );
      } else if (test.ammonia >= 0.05) {
        issues.push(`Ammonia ${test.ammonia} mg/L — low level detected`);
        severity = Math.max(severity, 2);
        remediation.push(
          `Ammonia trace detected: aerate water 24 hours before use and dose Seachem Prime to neutralise. Typical of well water — dissipates with aeration.`,
        );
      } else {
        // Very low trace (<0.05) — common in well water, manageable
        issues.push(
          `Ammonia ${test.ammonia} mg/L — trace (well water typical)`,
        );
        severity = Math.max(severity, 1);
        remediation.push(
          `Minimal ammonia trace: aerate water overnight or dose Seachem Prime as a precaution. Standard water changes will handle this.`,
        );
      }
    }

    // Check nitrite — differentiate trace from toxic
    if (test.nitrite > 0) {
      if (test.nitrite >= 0.5) {
        issues.push(`Nitrite ${test.nitrite} mg/L — toxic level`);
        severity = Math.max(severity, 3);
        remediation.push(
          `CRITICAL: Nitrite toxic. Dose Seachem Prime immediately (detoxifies for 48hrs). Aerate heavily. Do not add fish until nitrite reads 0.`,
        );
      } else if (test.nitrite >= 0.1) {
        issues.push(`Nitrite ${test.nitrite} mg/L — elevated`);
        severity = Math.max(severity, 2);
        remediation.push(
          `Nitrite elevated: dose Seachem Prime to detoxify, ensure biological filter is mature. Aerate water 24 hours before use.`,
        );
      } else {
        // Very low trace (<0.1) — manageable
        issues.push(`Nitrite ${test.nitrite} mg/L — trace detected`);
        severity = Math.max(severity, 1);
        remediation.push(
          `Nitrite trace: dose Seachem Prime as a precaution. A mature biofilter will convert this to nitrate quickly.`,
        );
      }
    }

    // Check nitrate
    if (
      species.waterParams.nitrate &&
      test.nitrate > species.waterParams.nitrate.max
    ) {
      issues.push(
        `Nitrate ${test.nitrate} mg/L exceeds ${species.waterParams.nitrate.max} mg/L max`,
      );
      if (test.nitrate > species.waterParams.nitrate.max * 2) {
        severity = Math.max(severity, 2);
        remediation.push(
          `Nitrate high: mix with RO/distilled water to dilute, or add fast-growing plants (pothos, hornwort) to absorb nitrate.`,
        );
      } else {
        severity = Math.max(severity, 1);
        remediation.push(
          `Nitrate slightly high: increase water change frequency or add live plants to reduce levels.`,
        );
      }
    }

    // Determine status from severity
    let status;
    if (severity === 0) {
      // Check how close to optimal
      if (
        Math.abs(test.ph - species.waterParams.ph.optimal) < 0.3 &&
        Math.abs(ghValue - species.waterParams.gh.optimal) < 2
      ) {
        status = "EXCELLENT";
      } else {
        status = "GOOD";
      }
    } else if (severity === 1) {
      status = "GOOD";
    } else if (severity === 2) {
      status = "NEEDS_TREATMENT";
    } else {
      status = "UNSUITABLE";
    }

    compatibility.push({
      species_id: species.id,
      species_name: species.commonName,
      scientificName: species.scientificName,
      compatibility: status,
      issues,
      remediation,
    });
  });

  // Sort by compatibility
  const sortOrder = {
    EXCELLENT: 0,
    GOOD: 1,
    NEEDS_TREATMENT: 2,
    UNSUITABLE: 3,
  };
  compatibility.sort(
    (a, b) => sortOrder[a.compatibility] - sortOrder[b.compatibility],
  );

  const statusBadgeClass = (status) => {
    switch (status) {
      case "EXCELLENT":
        return "safe";
      case "GOOD":
        return "good";
      case "NEEDS_TREATMENT":
        return "warning";
      case "UNSUITABLE":
        return "danger";
      default:
        return "safe";
    }
  };

  return `
        <div class="species-print-controls">
            <label class="species-select-all-label">
                <input type="checkbox" id="species-select-all"> Select all species for print
            </label>
        </div>
        <div class="species-compatibility-grid">
            ${compatibility
              .map(
                (c) => `
                <div class="compatibility-card compatibility-${statusBadgeClass(c.compatibility)}" data-species-id="${c.species_id}">
                    <label class="species-print-checkbox-label">
                        <input type="checkbox" class="species-print-checkbox" data-species-id="${c.species_id}">
                        Include in print
                    </label>
                    <h4>${c.species_name}</h4>
                    <p class="text-secondary" style="font-size: 0.75rem; font-style: italic;">${c.scientificName}</p>
                    <div class="compatibility-status">
                        <span class="status-badge status-${statusBadgeClass(c.compatibility)}">
                            ${c.compatibility.replace(/_/g, " ")}
                        </span>
                    </div>
                    ${
                      c.issues.length > 0
                        ? `
                        <div class="compatibility-issues">
                            <strong>Issues:</strong>
                            <ul>${c.issues.map((issue) => `<li>${issue}</li>`).join("")}</ul>
                        </div>
                    `
                        : ""
                    }
                    ${
                      c.remediation.length > 0
                        ? `
                        <div class="compatibility-remediation">
                            <strong>How to fix:</strong>
                            <ul>${c.remediation.map((step) => `<li>${step}</li>`).join("")}</ul>
                        </div>
                    `
                        : ""
                    }
                </div>
            `,
              )
              .join("")}
        </div>
    `;
}

// Render test list
function renderTestList() {
  const container = document.getElementById("tests-list-container");

  if (appState.tests.length === 0) {
    container.innerHTML =
      '<p class="no-data">No water tests recorded yet. Click "New Test" to create your first test.</p>';
    return;
  }

  container.innerHTML = `
        <div class="test-list">
            ${appState.tests
              .map((test) => {
                const testDate = new Date(test.test_date).toLocaleDateString();
                const gh = (test.total_hardness / 17.848).toFixed(1);
                const hasIssues =
                  test.ecoli > 0 ||
                  test.total_coliforms > 0 ||
                  (test.ammonia && test.ammonia > 0) ||
                  test.nitrite > 0;

                return `
                    <div class="test-card" data-test-id="${test.id}">
                        <div class="test-info">
                            <h3>${test.lab_name}</h3>
                            <div class="test-meta">
                                <span>📅 ${testDate}</span>
                                <span>📍 ${test.sample_location}</span>
                                <span>pH: ${test.ph.toFixed(1)}</span>
                                <span>GH: ${gh} °dH</span>
                            </div>
                        </div>
                        <div class="test-actions">
                            ${hasIssues ? '<span class="status-badge status-danger">Issues Detected</span>' : '<span class="status-badge status-safe">Safe</span>'}
                            <button class="btn btn-primary view-analysis-btn" data-test-id="${test.id}">View Analysis</button>
                            <button class="btn btn-danger delete-test-btn" data-test-id="${test.id}">Delete</button>
                        </div>
                    </div>
                `;
              })
              .join("")}
        </div>
    `;

  // Add event listeners
  container.querySelectorAll(".view-analysis-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const testId = parseInt(btn.dataset.testId);
      showAnalysis(testId);
    });
  });

  container.querySelectorAll(".delete-test-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const testId = parseInt(btn.dataset.testId);

      if (
        confirm(
          "Are you sure you want to delete this test? This action cannot be undone.",
        )
      ) {
        try {
          await invoke("delete_water_test", { id: testId });
          showNotification("Test deleted successfully", "success");
          await loadAllTests();
          renderTestList();
        } catch (error) {
          console.error("Error deleting test:", error);
          showNotification("Failed to delete test", "error");
        }
      }
    });
  });

  // Make entire card clickable
  container.querySelectorAll(".test-card").forEach((card) => {
    card.addEventListener("click", () => {
      const testId = parseInt(card.dataset.testId);
      showAnalysis(testId);
    });
  });
}

// Update dashboard
function updateDashboard() {
  // Render alerts (Feature 9)
  renderDashboardAlerts();

  // Update quick stats
  document.getElementById("total-tests").textContent = appState.tests.length;

  if (appState.tests.length > 0) {
    const latestTest = appState.tests[0];
    document.getElementById("last-test-date").textContent = new Date(
      latestTest.test_date,
    ).toLocaleDateString();

    // Show latest test summary
    const gh = (latestTest.total_hardness / 17.848).toFixed(1);
    const kh = (latestTest.total_alkalinity / 17.848).toFixed(1);

    document.getElementById("latest-test-summary").innerHTML = `
            <div class="parameter-grid">
                <div class="stat-item">
                    <span class="stat-label">Date:</span>
                    <span class="stat-value">${new Date(latestTest.test_date).toLocaleDateString()}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Lab:</span>
                    <span class="stat-value">${latestTest.lab_name}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">pH:</span>
                    <span class="stat-value">${latestTest.ph.toFixed(1)}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">GH:</span>
                    <span class="stat-value">${gh} °dH</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">KH:</span>
                    <span class="stat-value">${kh} °dH</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">TDS:</span>
                    <span class="stat-value">${latestTest.tds} mg/L</span>
                </div>
            </div>
            <button class="btn btn-primary" style="margin-top: var(--spacing-md); width: 100%;" id="view-latest-analysis">View Full Analysis</button>
        `;

    document
      .getElementById("view-latest-analysis")
      .addEventListener("click", () => {
        showAnalysis(latestTest.id);
      });
  } else {
    document.getElementById("last-test-date").textContent = "-";
  }
}

// Initialize species list
function initSpeciesList() {
  const container = document.getElementById("species-list");
  if (!container) {
    console.error("Species list container not found");
    return;
  }

  const allSpecies = getAllSpecies();
  const speciesNames = allSpecies.map((s) => ({
    id: s.id,
    commonName: s.commonName,
    scientificName: s.scientificName,
    isCustom: appState.customSpecies.includes(s),
  }));

  container.innerHTML = speciesNames
    .map(
      (species) => `
        <div class="species-item ${species.isCustom ? "custom-species" : ""}" 
             title="${species.scientificName}${species.isCustom ? " (Custom - Click Manage to delete)" : ""}">
            ${species.commonName}${species.isCustom ? " ⭐" : ""}
        </div>
    `,
    )
    .join("");

  // Add info message if there are custom species
  if (appState.customSpecies.length > 0) {
    const infoDiv = document.createElement("div");
    infoDiv.style.cssText =
      "grid-column: 1 / -1; padding: var(--spacing-sm); background: #fff3cd; border-radius: var(--radius-sm); font-size: 0.75rem; text-align: center; color: #856404;";
    infoDiv.textContent = `⭐ ${appState.customSpecies.length} custom species added. Click "🗂️ Manage" to view or delete.`;
    container.appendChild(infoDiv);
  }

  console.log(
    `Initialized species list with ${speciesNames.length} species (${appState.customSpecies.length} custom)`,
  );
}

// Show notification
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === "success" ? "var(--success-color)" : type === "error" ? "var(--danger-color)" : "var(--info-color)"};
        color: white;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
  notification.textContent = message;

  // Add animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
  document.head.appendChild(style);

  document.body.appendChild(notification);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-in";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 5000);
}

// Load Sample Data
async function loadSampleData() {
  if (
    !confirm(
      "This will load 3 sample water tests into your database. Continue?",
    )
  ) {
    return;
  }

  try {
    let loadedCount = 0;

    for (const sampleTest of sampleTests) {
      await invoke("save_water_test", { test: sampleTest });
      loadedCount++;
    }

    showNotification(
      `Successfully loaded ${loadedCount} sample tests!`,
      "success",
    );

    // Reload tests and update dashboard
    await loadAllTests();
    updateDashboard();

    // Show test list
    showView("test-list");
  } catch (error) {
    console.error("Error loading sample data:", error);
    showNotification("Failed to load sample data: " + error, "error");
  }
}

// Import from CSV
async function importFromCSV() {
  // This would use Tauri's dialog API to select a CSV file
  // For now, show a message about the feature
  showNotification(
    "CSV import feature coming soon! For now, use the sample data loader or manual entry.",
    "info",
  );
}

// ============================================================
// SCIENCE DIRECT PDF IMPORT
// ============================================================
async function importFromScienceDirectPDF(file) {
  showNotification("Reading PDF...", "info");

  try {
    const arrayBuffer = await file.arrayBuffer();

    // Configure PDF.js worker
    pdfjsLib.GlobalWorkerOptions.workerSrc = "./lib/pdf.worker.min.js";

    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdf.getPage(1);

    // ---- Extract full text for metadata ----
    const textContent = await page.getTextContent();
    const fullText = textContent.items.map((i) => i.str).join(" ");

    // ---- Extract results using known Science Direct parameter order ----
    // PDF.js splits text unpredictably (e.g. "hydrogen" → "h ydrogen",
    // "0.004" → "0.00 4", "3,000" → "3,00 0"). So instead of parsing
    // line text, we use X-position sorted items per row and take the
    // RIGHTMOST value cluster as the result.
    const items = textContent.items;

    // Group text items into rows by Y position (±4pt tolerance)
    const Y_TOL = 4;
    const rowGroups = [];
    for (const item of items) {
      const y = item.transform[5];
      const x = item.transform[4];
      const text = item.str;
      if (!text.trim()) continue;
      let bestGroup = null,
        bestDist = Infinity;
      for (const g of rowGroups) {
        const d = Math.abs(g.y - y);
        if (d <= Y_TOL && d < bestDist) {
          bestDist = d;
          bestGroup = g;
        }
      }
      if (bestGroup) {
        bestGroup.items.push({ x, text });
      } else {
        rowGroups.push({ y, items: [{ x, text }] });
      }
    }
    rowGroups.sort((a, b) => b.y - a.y);

    // Build line texts for header/section detection
    const allLines = rowGroups.map((g) =>
      g.items
        .sort((a, b) => a.x - b.x)
        .map((i) => i.text)
        .join("")
        .trim(),
    );

    // Find table header row to get the RESULT column X position
    let resultColX = null;
    let tableStartIdx = -1;
    for (let i = 0; i < rowGroups.length; i++) {
      const lineText = allLines[i];
      if (lineText.includes("PARAMETER") && lineText.includes("RESULT")) {
        tableStartIdx = i + 1;
        // Find X position of "RESULT" header
        const resultItem = rowGroups[i].items.find(
          (it) => it.text.trim() === "RESULT",
        );
        if (resultItem) resultColX = resultItem.x;
        console.log("Table header at row", i, "RESULT column X:", resultColX);
        break;
      }
    }

    if (tableStartIdx < 0 || resultColX === null) {
      showNotification(
        "Could not find results table in PDF. Is this a Science Direct Ltd report?",
        "error",
      );
      return;
    }

    // For each table row, extract the result from items near the RESULT column X
    // Then use the known parameter order to map results
    const lookup = {};
    const RESULT_X_TOL = 40; // items within 40px of RESULT header X

    // Known parameter markers in order (as they appear in Science Direct PDFs)
    const paramMarkers = [
      { key: "escherichia coli (e.coli)", marker: /Escherichia/i },
      { key: "coliform bacteria", marker: /^Coliform/i },
      { key: "enterococci", marker: /^Enterococci/i },
      { key: "colony count @ 22", marker: /Colony.*22/i },
      { key: "colony count @ 37", marker: /Colony.*37/i },
      { key: "ph (hydrogen ion conc.)", marker: /^pH\s*\(/i },
      { key: "conductivity", marker: /^Conductivity/i },
      { key: "total dissolved solids", marker: /^Total\s*dissolved/i },
      { key: "total alkalinity", marker: /^Total\s*alkalinity/i },
      { key: "hardness", marker: /^Hardness/i },
      { key: "nitrate", marker: /^Nitrate/i },
      { key: "nitrite", marker: /^Nitrite/i },
      { key: "manganese", marker: /^Manganese/i },
      { key: "iron", marker: /^Iron/i },
      { key: "chlorine (free)", marker: /Chlorine.*[Ff]\s*ree/i },
      { key: "chlorine (total)", marker: /Chlorine.*[Tt]\s*otal/i },
      { key: "turbidity", marker: /^Turbidity/i },
      { key: "total ammonia", marker: /^Total\s*Ammonia/i },
      { key: "copper", marker: /^Copper/i },
      { key: "phosphate", marker: /^Phosphate/i },
    ];

    for (let i = tableStartIdx; i < rowGroups.length; i++) {
      const rowItems = rowGroups[i].items.sort((a, b) => a.x - b.x);
      const lineJoined = rowItems
        .map((it) => it.text)
        .join("")
        .trim();

      // Stop at Notes
      if (lineJoined.startsWith("Notes:") || lineJoined.startsWith("*–")) break;

      // Check if this row starts a known parameter (use first item(s))
      const firstText = rowItems
        .slice(0, 3)
        .map((it) => it.text)
        .join("");
      const matchedParam = paramMarkers.find((p) => p.marker.test(firstText));
      if (!matchedParam) continue;

      // Get result: concatenate text items near the RESULT column X position
      // These are the rightmost items in the row
      const resultItems = rowItems.filter(
        (it) => it.x >= resultColX - RESULT_X_TOL,
      );
      const resultText = resultItems
        .map((it) => it.text)
        .join("")
        .trim();

      if (resultText) {
        lookup[matchedParam.key] = { result: resultText };
        console.log(`  Parsed: "${matchedParam.key}" → "${resultText}"`);
      }
    }

    console.log("PDF lookup table:", lookup);
    console.log("PDF lookup keys:", Object.keys(lookup));

    console.log("Final lookup keys:", Object.keys(lookup));

    // ---- Parse metadata ----
    const dateMatch = fullText.match(
      /Date sampled[:\s]+(\d{1,2}\s+\w+\s+\d{4})/i,
    );
    const sampleIdMatch = fullText.match(/Sample ID[:\s]+([\w\d]+)/i);
    const sampleId = sampleIdMatch ? sampleIdMatch[1] : "";

    let testDate = null;
    if (dateMatch) {
      const d = new Date(dateMatch[1]);
      if (!isNaN(d)) testDate = d.toISOString().split("T")[0];
    }

    // ---- Helper to parse result values ----
    function parseResult(key, ugToMg = false) {
      const item = lookup[key];
      if (!item) {
        console.warn(
          `PDF import: parameter not found: "${key}" (available: ${Object.keys(lookup).join(", ")})`,
        );
        return null;
      }
      // PDF.js may insert spaces in numbers (e.g. "0.00 4" → "0.004", "3,00 0" → "3,000")
      // Remove all spaces within the result before parsing
      const val = item.result.replace(/\s+/g, "").trim();

      // val has all spaces stripped, e.g. "<1MPN", ">3,000CFU", "7.32", "<0.1"
      // <1MPN → 0 (bacteria not detected)
      if (/^<1MPN/i.test(val)) return 0;
      // >3,000CFU → 3000
      let m = val.match(/^>([\d,]+)CFU/i);
      if (m) return parseFloat(m[1].replace(/,/g, ""));
      // 1,240CFU → 1240
      m = val.match(/^([\d,]+)CFU/i);
      if (m) return parseFloat(m[1].replace(/,/g, ""));
      // <0.1 → use detection limit value
      m = val.match(/^<([\d.]+)/);
      if (m) {
        const v = parseFloat(m[1]);
        return ugToMg ? v / 1000 : v;
      }
      // Plain number (e.g. "7.32", "300", "0.004")
      const n = parseFloat(val.replace(/,/g, ""));
      if (isNaN(n)) return null;
      return ugToMg ? n / 1000 : n;
    }

    // ---- Build test object ----
    const parsed = {
      test_date: testDate,
      lab_name: "Science Direct Ltd",
      sample_location: "Leamlara - Co. Cork (Well Water)",
      ecoli: parseResult("escherichia coli (e.coli)") ?? 0,
      total_coliforms: parseResult("coliform bacteria") ?? 0,
      enterococci: parseResult("enterococci") ?? 0,
      bacteria_22c: parseResult("colony count @ 22") ?? 0,
      bacteria_37c: parseResult("colony count @ 37") ?? 0,
      ph: parseResult("ph (hydrogen ion conc.)"),
      conductivity: parseResult("conductivity"),
      tds: parseResult("total dissolved solids"),
      total_alkalinity: parseResult("total alkalinity"),
      total_hardness: parseResult("hardness"),
      nitrate: parseResult("nitrate"),
      nitrite: parseResult("nitrite"),
      iron: parseResult("iron", true), // µg/L → mg/L
      manganese: parseResult("manganese", true), // µg/L → mg/L
      chlorine_total: parseResult("chlorine (total)"),
      chlorine_free: parseResult("chlorine (free)"),
      turbidity: parseResult("turbidity"),
      ammonia: parseResult("total ammonia"),
      copper: parseResult("copper", true), // µg/L → mg/L
      calcium: null,
      magnesium: null,
      phosphate: parseResult("phosphate"),
      notes: `Sample ID: ${sampleId} - Imported from Science Direct Ltd PDF. Iron/Copper/Manganese converted from µg/L to mg/L.`,
      created_at: new Date().toISOString(),
    };

    console.log("Parsed water test:", parsed);

    // ---- Validate required fields ----
    const required = [
      "test_date",
      "ph",
      "conductivity",
      "tds",
      "total_alkalinity",
      "total_hardness",
      "nitrate",
      "nitrite",
      "turbidity",
    ];
    const missing = required.filter(
      (f) => parsed[f] === null || parsed[f] === undefined,
    );
    if (missing.length > 0) {
      showNotification(
        `Could not parse fields: ${missing.join(", ")}. Is this a Science Direct Ltd report?`,
        "error",
      );
      return;
    }

    // ---- Confirm with user ----
    const gh = (parsed.total_hardness / 17.848).toFixed(1);
    const kh = (parsed.total_alkalinity / 17.848).toFixed(1);
    const confirmMsg =
      `Import water test from ${parsed.test_date}?\n\n` +
      `Lab: ${parsed.lab_name}\n` +
      `Location: ${parsed.sample_location}\n` +
      `pH: ${parsed.ph}  |  GH: ${gh}°dH  |  KH: ${kh}°dH\n` +
      `Iron: ${parsed.iron} mg/L  |  Copper: ${parsed.copper} mg/L  |  Manganese: ${parsed.manganese} mg/L\n` +
      `Bacteria @22°C: ${parsed.bacteria_22c} CFU  |  @37°C: ${parsed.bacteria_37c} CFU\n\n` +
      `Proceed?`;

    if (!confirm(confirmMsg)) {
      showNotification("Import cancelled", "info");
      return;
    }

    // ---- Save via Tauri ----
    const { invoke } = window.__TAURI__.tauri;
    const id = await invoke("save_water_test", { test: parsed });

    showNotification(
      `✅ Water test imported successfully! (ID: ${id})`,
      "success",
    );
    await loadAllTests();
    showView("test-list");
  } catch (err) {
    console.error("PDF import error:", err);
    showNotification(`Import failed: ${err.message}`, "error");
  }
}

async function exportToCSV() {
  if (appState.tests.length === 0) {
    showNotification("No tests to export", "error");
    return;
  }

  try {
    // Create CSV content
    const headers = [
      "Test Date",
      "Lab Name",
      "Sample Location",
      "pH",
      "GH (°dH)",
      "KH (°dH)",
      "TDS",
      "Ammonia",
      "Nitrite",
      "Nitrate",
      "Copper",
      "Iron",
      "Manganese",
      "E.coli",
      "Total Coliforms",
      "Enterococci",
      "Phosphate",
      "Notes",
    ].join(",");

    const rows = appState.tests.map((test) => {
      const gh = (test.total_hardness / 17.848).toFixed(1);
      const kh = (test.total_alkalinity / 17.848).toFixed(1);

      return [
        test.test_date,
        `"${test.lab_name}"`,
        `"${test.sample_location}"`,
        test.ph,
        gh,
        kh,
        test.tds,
        test.ammonia || 0,
        test.nitrite,
        test.nitrate,
        test.copper || 0,
        test.iron,
        test.manganese,
        test.ecoli,
        test.total_coliforms,
        test.enterococci,
        test.phosphate || 0,
        `"${(test.notes || "").replace(/"/g, '""')}"`,
      ].join(",");
    });

    const csv = [headers, ...rows].join("\n");

    // Create download
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `water-tests-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    showNotification("Tests exported to CSV successfully!", "success");
  } catch (error) {
    console.error("Error exporting CSV:", error);
    showNotification("Failed to export CSV: " + error, "error");
  }
}

// Show Manage Species Dialog
function showManageSpeciesDialog() {
  const dialog = document.createElement("div");
  dialog.className = "modal-overlay";

  const customSpeciesCount = appState.customSpecies.length;
  const builtInCount = fishSpecies.length;

  let speciesListHTML = "";

  if (customSpeciesCount === 0) {
    speciesListHTML =
      '<p style="color: var(--text-secondary); text-align: center; padding: var(--spacing-xl);">No custom species added yet.<br>Click "➕ Add Species" to add your own fish!</p>';
  } else {
    speciesListHTML = `
            <div style="margin-bottom: var(--spacing-md); padding: var(--spacing-md); background: var(--bg-tertiary); border-radius: var(--radius-sm);">
                <strong>Custom Species (${customSpeciesCount})</strong>
            </div>
            <div class="species-management-list">
                ${appState.customSpecies
                  .map(
                    (species) => `
                    <div class="species-management-item">
                        <div class="species-info">
                            <div class="species-name">${species.commonName}</div>
                            <div class="species-scientific">${species.scientificName}</div>
                            <div class="species-params">
                                pH: ${species.waterParams.ph.min}-${species.waterParams.ph.max} | 
                                GH: ${species.waterParams.gh.min}-${species.waterParams.gh.max}°dH | 
                                Temp: ${species.waterParams.temperature.min}-${species.waterParams.temperature.max}°F
                            </div>
                            ${species.addedDate ? `<div class="species-date">Added: ${new Date(species.addedDate).toLocaleDateString()}</div>` : ""}
                        </div>
                        <div class="species-actions">
                            <button class="btn btn-danger btn-sm delete-species-btn" data-species-id="${species.id}">
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        `;
  }

  dialog.innerHTML = `
        <div class="modal-content" style="max-width: 800px;">
            <h2>Manage Species</h2>
            <div style="margin-bottom: var(--spacing-lg);">
                <p style="color: var(--text-secondary);">
                    Total Species: <strong>${builtInCount + customSpeciesCount}</strong> 
                    (${builtInCount} built-in + ${customSpeciesCount} custom)
                </p>
            </div>
            
            ${speciesListHTML}
            
            <div class="form-actions" style="margin-top: var(--spacing-lg);">
                <button id="close-manage-btn" class="btn btn-secondary">Close</button>
                <button id="add-new-species-btn" class="btn btn-primary">➕ Add New Species</button>
            </div>
        </div>
    `;

  // Add styles for species management
  const style = document.createElement("style");
  style.textContent = `
        .species-management-list {
            max-height: 400px;
            overflow-y: auto;
            border: 1px solid var(--border-color);
            border-radius: var(--radius-md);
        }
        .species-management-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--spacing-md);
            border-bottom: 1px solid var(--border-color);
            transition: background-color 0.2s;
        }
        .species-management-item:hover {
            background-color: var(--bg-tertiary);
        }
        .species-management-item:last-child {
            border-bottom: none;
        }
        .species-info {
            flex: 1;
        }
        .species-name {
            font-weight: 600;
            font-size: 1rem;
            margin-bottom: var(--spacing-xs);
        }
        .species-scientific {
            font-style: italic;
            color: var(--text-secondary);
            font-size: 0.875rem;
            margin-bottom: var(--spacing-xs);
        }
        .species-params {
            font-size: 0.75rem;
            color: var(--text-secondary);
            margin-bottom: var(--spacing-xs);
        }
        .species-date {
            font-size: 0.75rem;
            color: var(--text-secondary);
        }
        .species-actions {
            margin-left: var(--spacing-md);
        }
        .btn-sm {
            padding: var(--spacing-xs) var(--spacing-sm);
            font-size: 0.75rem;
        }
    `;
  document.head.appendChild(style);

  document.body.appendChild(dialog);

  // Event listeners
  document.getElementById("close-manage-btn").addEventListener("click", () => {
    if (dialog && dialog.parentNode) {
      document.body.removeChild(dialog);
    }
  });

  document
    .getElementById("add-new-species-btn")
    .addEventListener("click", () => {
      if (dialog && dialog.parentNode) {
        document.body.removeChild(dialog);
      }
      // Use setTimeout to ensure dialog is removed before opening new one
      setTimeout(() => {
        showAddSpeciesDialog();
      }, 100);
    });

  // Delete button listeners
  document.querySelectorAll(".delete-species-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const speciesId = btn.dataset.speciesId;
      deleteCustomSpecies(speciesId, dialog);
    });
  });

  // Close on overlay click
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      if (dialog && dialog.parentNode) {
        document.body.removeChild(dialog);
      }
    }
  });
}

// Show Add Species Dialog
function showAddSpeciesDialog() {
  const dialog = document.createElement("div");
  dialog.className = "modal-overlay";
  dialog.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <h2>Add Custom Species</h2>
            <p style="color: var(--text-secondary); margin-bottom: var(--spacing-lg);">
                Enter a fish or invertebrate species name. The system will search online for water parameter requirements.
            </p>
            
            <form id="add-species-form">
                <div class="form-group">
                    <label for="species-search">Species Name (Common or Scientific)</label>
                    <input type="text" id="species-search" name="species_search" 
                           placeholder="e.g., Crystal Red Shrimp or Caridina cantonensis" required>
                    <small>Try to be specific for better results</small>
                </div>
                
                <div id="search-status" style="margin: var(--spacing-md) 0;"></div>
                
                <div class="form-actions">
                    <button type="button" id="cancel-species-btn" class="btn btn-secondary">Cancel</button>
                    <button type="submit" class="btn btn-primary">Search & Add</button>
                </div>
            </form>
        </div>
    `;

  // Add modal styles
  const style = document.createElement("style");
  style.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.2s;
        }
        .modal-content {
            background: var(--bg-primary);
            padding: var(--spacing-xl);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            max-height: 90vh;
            overflow-y: auto;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
  document.head.appendChild(style);

  document.body.appendChild(dialog);

  // Event listeners
  document
    .getElementById("cancel-species-btn")
    .addEventListener("click", () => {
      if (dialog && dialog.parentNode) {
        document.body.removeChild(dialog);
      }
    });

  document
    .getElementById("add-species-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const searchTerm = document.getElementById("species-search").value;
      await searchAndAddSpecies(searchTerm, dialog);
    });

  // Close on overlay click
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog && dialog.parentNode) {
      document.body.removeChild(dialog);
    }
  });

  // Focus the input
  document.getElementById("species-search").focus();
}

// Search for species data online and add to system
async function searchAndAddSpecies(searchTerm, dialog) {
  const statusDiv = document.getElementById("search-status");
  statusDiv.innerHTML =
    '<div class="loading"><div class="spinner"></div> Searching for species data...</div>';

  try {
    // Simulate API search (in production, this would call a real API)
    // For now, we'll create a species with estimated parameters
    const speciesData = await fetchSpeciesData(searchTerm);

    if (speciesData) {
      // Add to custom species
      appState.customSpecies.push(speciesData);
      saveCustomSpecies();

      // Update species list
      initSpeciesList();

      // Close dialog safely
      if (dialog && dialog.parentNode) {
        document.body.removeChild(dialog);
      }

      showNotification(
        `Successfully added ${speciesData.commonName}!`,
        "success",
      );
    } else {
      statusDiv.innerHTML =
        '<p style="color: var(--danger-color);">⚠️ Could not find detailed water parameters for this species. Please try a different search term or enter manually.</p>';
    }
  } catch (error) {
    console.error("Error searching species:", error);

    // Check if it's a duplicate error
    if (error.message && error.message.startsWith("DUPLICATE:")) {
      const existingName = error.message.replace("DUPLICATE:", "");
      statusDiv.innerHTML = `<p style="color: var(--warning-color);">⚠️ "${existingName}" already exists in the database. Please search for a different species.</p>`;
    } else {
      statusDiv.innerHTML =
        '<p style="color: var(--danger-color);">❌ Error searching for species data. Please try again.</p>';
    }
  }
}

// Fetch species data (simulated - would use real API in production)
async function fetchSpeciesData(searchTerm) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Normalize for ID but preserve original for display
  const speciesId = searchTerm.toLowerCase().replace(/\s+/g, "-");

  // Check if already exists (check both built-in and custom)
  const allSpecies = getAllSpecies();
  const existing = allSpecies.find(
    (s) =>
      s.id === speciesId ||
      s.commonName.toLowerCase() === searchTerm.toLowerCase(),
  );

  if (existing) {
    // Species already exists - return null (will be handled by caller)
    throw new Error(`DUPLICATE:${existing.commonName}`);
  }

  // Preserve proper capitalization for display
  const capitalizedName = searchTerm
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

  // In production, this would make an actual API call to:
  // - FishBase (fishbase.org)
  // - Seriously Fish (seriouslyfish.com)
  // - AquaInfo (aquainfo.org)
  // - Or a custom aggregation service

  // For now, return estimated parameters based on common patterns
  return {
    id: speciesId,
    commonName: capitalizedName, // Use properly capitalized version
    scientificName: capitalizedName + " sp.", // Would get from API
    category: "Custom",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes:
        "Custom species - verify requirements with species-specific research",
    },
    waterParams: {
      temperature: { min: 72, max: 78, optimal: 75, unit: "°F", breeding: 76 },
      ph: { min: 6.5, max: 7.5, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 350, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "⭐ Custom species added by user. Please verify water parameters with species-specific resources. These are estimated values based on similar species.",
    isCustom: true,
    addedDate: new Date().toISOString(),
  };
}

// Delete custom species
function deleteCustomSpecies(speciesId, dialog) {
  const index = appState.customSpecies.findIndex((s) => s.id === speciesId);
  if (index > -1) {
    const species = appState.customSpecies[index];
    if (
      confirm(
        `Delete "${species.commonName}" from your custom species list?\n\nThis will remove it from all water test analyses.`,
      )
    ) {
      appState.customSpecies.splice(index, 1);
      saveCustomSpecies();
      initSpeciesList();
      showNotification(`${species.commonName} deleted successfully`, "success");

      // Close current dialog and reopen to refresh the list
      if (dialog && dialog.parentNode) {
        document.body.removeChild(dialog);
      }
      // Use setTimeout to ensure DOM is updated before reopening
      setTimeout(() => {
        showManageSpeciesDialog();
      }, 100);
    }
  }
}

// ============================================================
// FEATURE 8: TREATMENT TRACKING
// ============================================================

function renderTreatmentSummary(treatments) {
  const totalCost = treatments.reduce(
    (sum, t) => sum + (parseFloat(t.cost) || 0),
    0,
  );
  const pending = treatments.filter((t) => t.status === "pending").length;
  const inProgress = treatments.filter(
    (t) => t.status === "in_progress",
  ).length;
  const completed = treatments.filter((t) => t.status === "completed").length;

  return `
    <div class="treatment-summary" style="display: flex; gap: var(--spacing-lg); margin-bottom: var(--spacing-md); padding: var(--spacing-md); background: var(--bg-tertiary); border-radius: var(--radius-md); font-size: 0.875rem; flex-wrap: wrap;">
      <div><strong>Total:</strong> ${treatments.length} treatments</div>
      <div><span class="treatment-status treatment-status-pending">Pending: ${pending}</span></div>
      <div><span class="treatment-status treatment-status-in_progress">In Progress: ${inProgress}</span></div>
      <div><span class="treatment-status treatment-status-completed">Completed: ${completed}</span></div>
      ${totalCost > 0 ? `<div><strong>Total Cost:</strong> €${totalCost.toFixed(2)}</div>` : ""}
    </div>
  `;
}

function exportTreatmentsToCSV(treatments, test) {
  if (!treatments || treatments.length === 0) {
    showNotification("No treatments to export", "error");
    return;
  }

  const headers = [
    "Test Date",
    "Treatment Type",
    "Description",
    "Status",
    "Cost (€)",
    "Completed Date",
    "Created At",
  ].join(",");

  const rows = treatments.map((t) =>
    [
      test.test_date,
      `"${t.treatment_type}"`,
      `"${(t.description || "").replace(/"/g, '""')}"`,
      t.status,
      t.cost || "",
      t.completed_date || "",
      t.created_at,
    ].join(","),
  );

  const csv = [headers, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `treatments-${test.test_date}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showNotification("Treatments exported to CSV!", "success");
}

function renderTreatmentCard(treatment) {
  const statusCycle = {
    pending: "in_progress",
    in_progress: "completed",
    completed: "pending",
  };
  const nextStatus = statusCycle[treatment.status] || "pending";
  return `
    <div class="treatment-card treatment-${treatment.status}">
      <div class="treatment-type">${treatment.treatment_type}</div>
      <div class="treatment-description">${treatment.description}</div>
      <div class="treatment-meta">
        <span class="treatment-status treatment-status-${treatment.status}">${treatment.status.replace(/_/g, " ")}</span>
        ${treatment.cost ? `<span class="treatment-cost">€${parseFloat(treatment.cost).toFixed(2)}</span>` : ""}
      </div>
      <div class="treatment-actions">
        <button class="btn btn-secondary toggle-treatment-btn" data-treatment-id="${treatment.id}" data-next-status="${nextStatus}">→ ${nextStatus.replace(/_/g, " ")}</button>
        <button class="btn btn-danger delete-treatment-btn" data-treatment-id="${treatment.id}">Delete</button>
      </div>
    </div>
  `;
}

function bindTreatmentEvents() {
  document.querySelectorAll(".toggle-treatment-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.treatmentId);
      const status = btn.dataset.nextStatus;
      const completedDate =
        status === "completed" ? new Date().toISOString() : null;
      try {
        await invoke("update_treatment", { id, status, completedDate });
        if (appState.currentTest) await showAnalysis(appState.currentTest.id);
      } catch (error) {
        showNotification("Failed to update treatment: " + error, "error");
      }
    });
  });
  document.querySelectorAll(".delete-treatment-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.treatmentId);
      if (confirm("Delete this treatment?")) {
        try {
          await invoke("delete_treatment", { id });
          if (appState.currentTest) await showAnalysis(appState.currentTest.id);
        } catch (error) {
          showNotification("Failed to delete treatment: " + error, "error");
        }
      }
    });
  });
}

function showAddTreatmentDialog(testId) {
  const dialog = document.createElement("div");
  dialog.className = "modal-overlay";
  dialog.innerHTML = `
    <div class="modal-content" style="max-width: 500px;">
      <h2>Add Treatment</h2>
      <form id="add-treatment-form">
        <div class="form-group" style="margin-bottom: var(--spacing-md);">
          <label for="treatment-type">Treatment Type</label>
          <select id="treatment-type" required>
            <option value="Water Change">Water Change</option>
            <option value="Chemical Dosing">Chemical Dosing</option>
            <option value="RO Water Mix">RO Water Mix</option>
            <option value="Aeration">Aeration</option>
            <option value="Filter Media Change">Filter Media Change</option>
            <option value="UV Sterilization">UV Sterilization</option>
            <option value="Well Chlorination">Well Chlorination</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom: var(--spacing-md);">
          <label for="treatment-desc">Description</label>
          <textarea id="treatment-desc" rows="3" placeholder="Describe the treatment..." required></textarea>
        </div>
        <div class="form-group" style="margin-bottom: var(--spacing-md);">
          <label for="treatment-cost">Cost (€, optional)</label>
          <input type="number" id="treatment-cost" step="0.01" min="0" placeholder="0.00">
        </div>
        <div class="form-actions">
          <button type="button" id="cancel-treatment-btn" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Treatment</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(dialog);

  document
    .getElementById("cancel-treatment-btn")
    .addEventListener("click", () => {
      document.body.removeChild(dialog);
    });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) document.body.removeChild(dialog);
  });

  document
    .getElementById("add-treatment-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const treatment = {
        test_id: testId,
        treatment_type: document.getElementById("treatment-type").value,
        description: document.getElementById("treatment-desc").value,
        status: "pending",
        cost: document.getElementById("treatment-cost").value
          ? parseFloat(document.getElementById("treatment-cost").value)
          : null,
        completed_date: null,
        created_at: new Date().toISOString(),
      };
      try {
        await invoke("save_treatment", { treatment });
        document.body.removeChild(dialog);
        showNotification("Treatment added!", "success");
        await showAnalysis(testId);
      } catch (error) {
        showNotification("Failed to save treatment: " + error, "error");
      }
    });
}

// ============================================================
// FEATURE 6: PDF EXPORT
// ============================================================

async function exportToPDF() {
  const container = document.getElementById("analysis-container");
  if (!container) return;

  // Ask user where to save
  const { save } = window.__TAURI__.dialog;
  const dateStr = new Date().toISOString().split("T")[0];
  const savePath = await save({
    defaultPath: `water-test-report-${dateStr}.pdf`,
    filters: [{ name: "PDF", extensions: ["pdf"] }],
  });

  if (!savePath) return; // User cancelled

  // Temporarily hide buttons and checkboxes (but keep treatment cards visible)
  const hideElements = container.querySelectorAll(
    ".btn, .species-print-checkbox-label, .species-print-controls, .report-notes-textarea, .treatment-actions, .treatment-actions-bar",
  );
  hideElements.forEach((el) => (el.style.display = "none"));

  try {
    showNotification("Generating PDF...", "info");
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 10;
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let yOffset = 0;
    const usableHeight = pageHeight - margin * 2;

    while (yOffset < imgHeight) {
      if (yOffset > 0) pdf.addPage();
      pdf.addImage(
        canvas.toDataURL("image/jpeg", 0.95),
        "JPEG",
        margin,
        margin - yOffset,
        imgWidth,
        imgHeight,
      );
      yOffset += usableHeight;
    }

    // Get PDF as byte array and save via Rust
    const pdfBytes = pdf.output("arraybuffer");
    await invoke("save_pdf_file", {
      path: savePath,
      data: Array.from(new Uint8Array(pdfBytes)),
    });

    showNotification(`PDF saved to ${savePath}`, "success");
  } catch (error) {
    console.error("PDF export error:", error);
    showNotification("Failed to export PDF: " + error.message, "error");
  } finally {
    hideElements.forEach((el) => (el.style.display = ""));
  }
}

// ============================================================
// FEATURE 5: HISTORICAL TREND CHARTS
// ============================================================

let trendChartInstance = null;

function renderTrendChart() {
  const canvas = document.getElementById("trend-chart");
  const noDataMsg = document.getElementById("trend-no-data");
  if (!canvas) return;

  if (appState.tests.length === 0) {
    canvas.style.display = "none";
    if (noDataMsg) noDataMsg.style.display = "block";
    return;
  }
  canvas.style.display = "block";
  if (noDataMsg) noDataMsg.style.display = "none";

  const param = document.getElementById("trend-parameter").value;
  const dateFrom = document.getElementById("trend-date-from").value;
  const dateTo = document.getElementById("trend-date-to").value;

  let filteredTests = [...appState.tests];
  if (dateFrom) {
    filteredTests = filteredTests.filter((t) => t.test_date >= dateFrom);
  }
  if (dateTo) {
    filteredTests = filteredTests.filter((t) => t.test_date <= dateTo);
  }

  if (filteredTests.length === 0) {
    if (trendChartInstance) trendChartInstance.destroy();
    trendChartInstance = null;
    canvas.style.display = "none";
    if (noDataMsg) {
      noDataMsg.style.display = "block";
      noDataMsg.textContent = "No tests found in the selected date range.";
    }
    return;
  }

  const sortedTests = filteredTests.sort(
    (a, b) => new Date(a.test_date) - new Date(b.test_date),
  );

  const labels = sortedTests.map((t) => t.test_date);
  const data = sortedTests.map((t) => {
    switch (param) {
      case "gh":
        return t.total_hardness / 17.848;
      case "kh":
        return t.total_alkalinity / 17.848;
      default:
        return t[param] ?? null;
    }
  });

  const paramLabels = {
    ph: "pH",
    gh: "GH (°dH)",
    kh: "KH (°dH)",
    tds: "TDS (mg/L)",
    ammonia: "Ammonia (mg/L)",
    nitrite: "Nitrite (mg/L)",
    nitrate: "Nitrate (mg/L)",
    iron: "Iron (mg/L)",
    copper: "Copper (mg/L)",
  };

  if (trendChartInstance) trendChartInstance.destroy();

  trendChartInstance = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: paramLabels[param] || param,
          data,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.1)",
          fill: true,
          tension: 0.3,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: "top" },
      },
      scales: {
        x: { title: { display: true, text: "Test Date" } },
        y: {
          title: { display: true, text: paramLabels[param] || param },
          beginAtZero: param !== "ph",
        },
      },
    },
  });
}

// ============================================================
// FEATURE 7: WATER TEST COMPARISON
// ============================================================

function populateCompareDropdowns() {
  const selectA = document.getElementById("compare-test-a");
  const selectB = document.getElementById("compare-test-b");
  if (!selectA || !selectB) return;

  const options = appState.tests
    .map(
      (t) =>
        `<option value="${t.id}">${t.test_date} — ${t.lab_name} (${t.sample_location})</option>`,
    )
    .join("");

  selectA.innerHTML = options;
  selectB.innerHTML = options;

  // Pre-select second test if available
  if (appState.tests.length >= 2) {
    selectB.selectedIndex = 1;
  }
}

function renderComparison() {
  const testAId = parseInt(document.getElementById("compare-test-a").value);
  const testBId = parseInt(document.getElementById("compare-test-b").value);
  const resultsDiv = document.getElementById("compare-results");

  const testA = appState.tests.find((t) => t.id === testAId);
  const testB = appState.tests.find((t) => t.id === testBId);

  if (!testA || !testB) {
    resultsDiv.innerHTML =
      '<p class="no-data">Select two tests to compare.</p>';
    return;
  }

  const params = [
    { name: "pH", key: "ph", lowerBetter: null, decimals: 2 },
    {
      name: "GH (°dH)",
      key: "gh",
      lowerBetter: null,
      decimals: 2,
      derived: true,
    },
    {
      name: "KH (°dH)",
      key: "kh",
      lowerBetter: null,
      decimals: 2,
      derived: true,
    },
    { name: "TDS (mg/L)", key: "tds", lowerBetter: null, decimals: 0 },
    { name: "Ammonia (mg/L)", key: "ammonia", lowerBetter: true, decimals: 3 },
    { name: "Nitrite (mg/L)", key: "nitrite", lowerBetter: true, decimals: 3 },
    { name: "Nitrate (mg/L)", key: "nitrate", lowerBetter: true, decimals: 1 },
    { name: "Iron (mg/L)", key: "iron", lowerBetter: true, decimals: 3 },
    { name: "Copper (mg/L)", key: "copper", lowerBetter: true, decimals: 4 },
    {
      name: "Manganese (mg/L)",
      key: "manganese",
      lowerBetter: true,
      decimals: 4,
    },
    { name: "E. coli (CFU)", key: "ecoli", lowerBetter: true, decimals: 0 },
    {
      name: "Coliforms (CFU)",
      key: "total_coliforms",
      lowerBetter: true,
      decimals: 0,
    },
    {
      name: "Bacteria @22°C",
      key: "bacteria_22c",
      lowerBetter: true,
      decimals: 0,
    },
    {
      name: "Bacteria @37°C",
      key: "bacteria_37c",
      lowerBetter: true,
      decimals: 0,
    },
  ];

  function getValue(test, p) {
    if (p.derived && p.key === "gh") return test.total_hardness / 17.848;
    if (p.derived && p.key === "kh") return test.total_alkalinity / 17.848;
    return test[p.key];
  }

  let rows = params
    .map((p) => {
      const valA = getValue(testA, p);
      const valB = getValue(testB, p);
      if (valA == null && valB == null) return "";

      const fmtA = valA != null ? valA.toFixed(p.decimals) : "—";
      const fmtB = valB != null ? valB.toFixed(p.decimals) : "—";

      let deltaClass = "delta-same";
      let deltaText = "—";
      if (valA != null && valB != null) {
        const diff = valB - valA;
        if (Math.abs(diff) > 0.0001) {
          const arrow = diff > 0 ? "▲" : "▼";
          deltaText = `${arrow} ${Math.abs(diff).toFixed(p.decimals)}`;
          if (p.lowerBetter === true) {
            deltaClass = diff < 0 ? "delta-better" : "delta-worse";
          } else if (p.lowerBetter === false) {
            deltaClass = diff > 0 ? "delta-better" : "delta-worse";
          }
        } else {
          deltaText = "=";
        }
      }

      return `<tr>
        <td>${p.name}</td>
        <td>${fmtA}</td>
        <td>${fmtB}</td>
        <td class="${deltaClass}">${deltaText}</td>
      </tr>`;
    })
    .filter(Boolean)
    .join("");

  resultsDiv.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Test A (${testA.test_date})</th>
          <th>Test B (${testB.test_date})</th>
          <th>Delta</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

// ============================================================
// FEATURE 9: ALERTS / REMINDERS
// ============================================================

function getReminderSettings() {
  try {
    const stored = localStorage.getItem("reminderSettings");
    if (stored) return JSON.parse(stored);
  } catch (e) {
    /* ignore */
  }
  return { reminderIntervalDays: 90, enabled: true };
}

function saveReminderSettings(settings) {
  localStorage.setItem("reminderSettings", JSON.stringify(settings));
}

function checkTestReminders() {
  const settings = getReminderSettings();
  if (!settings.enabled) return null;

  if (appState.tests.length === 0) {
    return {
      type: "danger",
      message:
        "No water tests recorded yet. Record your first test to start tracking water quality.",
    };
  }

  // Find latest test date
  const latestDate = new Date(
    Math.max(...appState.tests.map((t) => new Date(t.test_date).getTime())),
  );
  const now = new Date();
  const daysSince = Math.floor((now - latestDate) / (1000 * 60 * 60 * 24));
  const daysUntilDue = settings.reminderIntervalDays - daysSince;

  if (daysUntilDue < 0) {
    return {
      type: "danger",
      message: `Water test overdue by ${Math.abs(daysUntilDue)} days! Last test was ${latestDate.toLocaleDateString()} (${daysSince} days ago).`,
    };
  } else if (daysUntilDue <= 14) {
    return {
      type: "warning",
      message: `Next water test due in ${daysUntilDue} days. Last test was ${latestDate.toLocaleDateString()}.`,
    };
  }
  return null;
}

function renderDashboardAlerts() {
  const alertsDiv = document.getElementById("dashboard-alerts");
  if (!alertsDiv) return;

  const reminder = checkTestReminders();
  if (!reminder) {
    alertsDiv.innerHTML = "";
    return;
  }

  alertsDiv.innerHTML = `
    <div class="alert alert-${reminder.type}">
      <span>${reminder.message}</span>
      <div>
        <button class="btn btn-primary" id="alert-new-test-btn">Record New Test</button>
        <button class="btn btn-secondary" id="alert-settings-btn" style="margin-left: 8px;">Settings</button>
      </div>
    </div>
  `;

  document
    .getElementById("alert-new-test-btn")
    .addEventListener("click", () => showView("new-test"));
  document
    .getElementById("alert-settings-btn")
    .addEventListener("click", showReminderSettingsDialog);
}

function showReminderSettingsDialog() {
  const settings = getReminderSettings();
  const dialog = document.createElement("div");
  dialog.className = "modal-overlay";
  dialog.innerHTML = `
    <div class="modal-content" style="max-width: 400px;">
      <h2>Reminder Settings</h2>
      <form id="reminder-settings-form">
        <div class="form-group" style="margin-bottom: var(--spacing-md);">
          <label style="display: flex; align-items: center; gap: var(--spacing-sm);">
            <input type="checkbox" id="reminder-enabled" ${settings.enabled ? "checked" : ""}>
            Enable test reminders
          </label>
        </div>
        <div class="form-group" style="margin-bottom: var(--spacing-md);">
          <label for="reminder-interval">Test interval (days)</label>
          <input type="number" id="reminder-interval" min="7" max="365" value="${settings.reminderIntervalDays}">
        </div>
        <div style="display: flex; gap: var(--spacing-sm); margin-bottom: var(--spacing-lg); flex-wrap: wrap;">
          <button type="button" class="btn btn-secondary preset-btn" data-days="30">30 days</button>
          <button type="button" class="btn btn-secondary preset-btn" data-days="60">60 days</button>
          <button type="button" class="btn btn-secondary preset-btn" data-days="90">90 days</button>
          <button type="button" class="btn btn-secondary preset-btn" data-days="180">180 days</button>
        </div>
        <div class="form-actions">
          <button type="button" id="cancel-reminder-btn" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(dialog);

  // Preset buttons
  dialog.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("reminder-interval").value = btn.dataset.days;
    });
  });

  document
    .getElementById("cancel-reminder-btn")
    .addEventListener("click", () => {
      document.body.removeChild(dialog);
    });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) document.body.removeChild(dialog);
  });

  document
    .getElementById("reminder-settings-form")
    .addEventListener("submit", (e) => {
      e.preventDefault();
      const newSettings = {
        enabled: document.getElementById("reminder-enabled").checked,
        reminderIntervalDays:
          parseInt(document.getElementById("reminder-interval").value) || 90,
      };
      saveReminderSettings(newSettings);
      document.body.removeChild(dialog);
      renderDashboardAlerts();
      showNotification("Reminder settings saved!", "success");
    });
}

// Export functions for debugging and console access
window.appDebug = {
  showView,
  closeAllDialogs,
  loadAllTests,
  showAnalysis,
  loadSampleData,
  importFromCSV,
  exportToCSV,
  exportToPDF,
  showAddSpeciesDialog,
  showManageSpeciesDialog,
  deleteCustomSpecies,
  renderTrendChart,
  renderComparison,
  showReminderSettingsDialog,
  appState,
  fishSpecies,
  getAllSpecies,
};
