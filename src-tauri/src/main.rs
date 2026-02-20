// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use rusqlite::{params, Connection, Result as SqlResult};
use serde::{Deserialize, Serialize};
use std::sync::Mutex;
use tauri::api::path::app_data_dir;
use tauri::{Manager, State};

// Database state
struct AppState {
    db: Mutex<Connection>,
}

// Water test result structure
#[derive(Debug, Serialize, Deserialize)]
struct WaterTest {
    id: Option<i64>,
    test_date: String,
    lab_name: String,
    sample_location: String,
    // Microbiological
    ecoli: f64,
    total_coliforms: f64,
    enterococci: f64,
    bacteria_22c: f64,
    bacteria_37c: f64,
    // Chemistry
    ph: f64,
    conductivity: f64,
    tds: f64,
    total_alkalinity: f64,
    total_hardness: f64,
    iron: f64,
    manganese: f64,
    nitrate: f64,
    nitrite: f64,
    chlorine_total: f64,
    chlorine_free: f64,
    turbidity: f64,
    // Subcontracted parameters
    ammonia: Option<f64>,
    copper: Option<f64>,
    calcium: Option<f64>,
    magnesium: Option<f64>,
    phosphate: Option<f64>,
    // Metadata
    notes: Option<String>,
    created_at: String,
}

// Treatment structure
#[derive(Debug, Serialize, Deserialize)]
struct Treatment {
    id: Option<i64>,
    test_id: i64,
    treatment_type: String,
    description: String,
    status: String,
    cost: Option<f64>,
    completed_date: Option<String>,
    created_at: String,
}

// Analysis result structure
#[derive(Debug, Serialize, Deserialize)]
struct WaterAnalysis {
    test_id: i64,
    overall_status: String, // "SAFE", "NEEDS_ATTENTION", "REQUIRES_TREATMENT"
    microbiological_status: String,
    nitrogen_status: String,
    hardness_status: String,
    metals_status: String,
    recommendations: Vec<String>,
    species_compatibility: Vec<SpeciesCompatibility>,
}

#[derive(Debug, Serialize, Deserialize)]
struct SpeciesCompatibility {
    species_id: String,
    species_name: String,
    compatibility: String, // "EXCELLENT", "GOOD", "NEEDS_TREATMENT", "UNSUITABLE"
    issues: Vec<String>,
}

// Initialize database
fn init_database(conn: &Connection) -> SqlResult<()> {
    conn.execute(
        "CREATE TABLE IF NOT EXISTS water_tests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            test_date TEXT NOT NULL,
            lab_name TEXT NOT NULL,
            sample_location TEXT NOT NULL,
            ecoli REAL NOT NULL,
            total_coliforms REAL NOT NULL,
            enterococci REAL NOT NULL,
            bacteria_22c REAL NOT NULL,
            bacteria_37c REAL NOT NULL,
            ph REAL NOT NULL,
            conductivity REAL NOT NULL,
            tds REAL NOT NULL,
            total_alkalinity REAL NOT NULL,
            total_hardness REAL NOT NULL,
            iron REAL NOT NULL,
            manganese REAL NOT NULL,
            nitrate REAL NOT NULL,
            nitrite REAL NOT NULL,
            chlorine_total REAL NOT NULL,
            chlorine_free REAL NOT NULL,
            turbidity REAL NOT NULL,
            ammonia REAL,
            copper REAL,
            calcium REAL,
            magnesium REAL,
            phosphate REAL,
            notes TEXT,
            created_at TEXT NOT NULL
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS treatments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            test_id INTEGER NOT NULL,
            treatment_type TEXT NOT NULL,
            description TEXT NOT NULL,
            status TEXT NOT NULL,
            cost REAL,
            completed_date TEXT,
            created_at TEXT NOT NULL,
            FOREIGN KEY (test_id) REFERENCES water_tests(id)
        )",
        [],
    )?;

    Ok(())
}

// Tauri commands

#[tauri::command]
fn save_water_test(state: State<AppState>, test: WaterTest) -> Result<i64, String> {
    let conn = state.db.lock().unwrap();

    conn.execute(
        "INSERT INTO water_tests (
            test_date, lab_name, sample_location,
            ecoli, total_coliforms, enterococci, bacteria_22c, bacteria_37c,
            ph, conductivity, tds, total_alkalinity, total_hardness,
            iron, manganese, nitrate, nitrite, chlorine_total, chlorine_free,
            turbidity, ammonia, copper, calcium, magnesium, phosphate,
            notes, created_at
        ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19, ?20, ?21, ?22, ?23, ?24, ?25, ?26, ?27)",
        params![
            test.test_date, test.lab_name, test.sample_location,
            test.ecoli, test.total_coliforms, test.enterococci, test.bacteria_22c, test.bacteria_37c,
            test.ph, test.conductivity, test.tds, test.total_alkalinity, test.total_hardness,
            test.iron, test.manganese, test.nitrate, test.nitrite, test.chlorine_total, test.chlorine_free,
            test.turbidity, test.ammonia, test.copper, test.calcium, test.magnesium, test.phosphate,
            test.notes, test.created_at
        ],
    ).map_err(|e| e.to_string())?;

    Ok(conn.last_insert_rowid())
}

#[tauri::command]
fn get_all_water_tests(state: State<AppState>) -> Result<Vec<WaterTest>, String> {
    let conn = state.db.lock().unwrap();

    let mut stmt = conn
        .prepare("SELECT * FROM water_tests ORDER BY test_date DESC")
        .map_err(|e| e.to_string())?;

    let tests = stmt
        .query_map([], |row| {
            Ok(WaterTest {
                id: Some(row.get(0)?),
                test_date: row.get(1)?,
                lab_name: row.get(2)?,
                sample_location: row.get(3)?,
                ecoli: row.get(4)?,
                total_coliforms: row.get(5)?,
                enterococci: row.get(6)?,
                bacteria_22c: row.get(7)?,
                bacteria_37c: row.get(8)?,
                ph: row.get(9)?,
                conductivity: row.get(10)?,
                tds: row.get(11)?,
                total_alkalinity: row.get(12)?,
                total_hardness: row.get(13)?,
                iron: row.get(14)?,
                manganese: row.get(15)?,
                nitrate: row.get(16)?,
                nitrite: row.get(17)?,
                chlorine_total: row.get(18)?,
                chlorine_free: row.get(19)?,
                turbidity: row.get(20)?,
                ammonia: row.get(21).ok(),
                copper: row.get(22).ok(),
                calcium: row.get(23).ok(),
                magnesium: row.get(24).ok(),
                phosphate: row.get(25).ok(),
                notes: row.get(26).ok(),
                created_at: row.get(27)?,
            })
        })
        .map_err(|e| e.to_string())?;

    let mut result = Vec::new();
    for test in tests {
        result.push(test.map_err(|e| e.to_string())?);
    }

    Ok(result)
}

#[tauri::command]
fn get_water_test(state: State<AppState>, id: i64) -> Result<WaterTest, String> {
    let conn = state.db.lock().unwrap();

    let test = conn
        .query_row(
            "SELECT * FROM water_tests WHERE id = ?1",
            params![id],
            |row| {
                Ok(WaterTest {
                    id: Some(row.get(0)?),
                    test_date: row.get(1)?,
                    lab_name: row.get(2)?,
                    sample_location: row.get(3)?,
                    ecoli: row.get(4)?,
                    total_coliforms: row.get(5)?,
                    enterococci: row.get(6)?,
                    bacteria_22c: row.get(7)?,
                    bacteria_37c: row.get(8)?,
                    ph: row.get(9)?,
                    conductivity: row.get(10)?,
                    tds: row.get(11)?,
                    total_alkalinity: row.get(12)?,
                    total_hardness: row.get(13)?,
                    iron: row.get(14)?,
                    manganese: row.get(15)?,
                    nitrate: row.get(16)?,
                    nitrite: row.get(17)?,
                    chlorine_total: row.get(18)?,
                    chlorine_free: row.get(19)?,
                    turbidity: row.get(20)?,
                    ammonia: row.get(21).ok(),
                    copper: row.get(22).ok(),
                    calcium: row.get(23).ok(),
                    magnesium: row.get(24).ok(),
                    phosphate: row.get(25).ok(),
                    notes: row.get(26).ok(),
                    created_at: row.get(27)?,
                })
            },
        )
        .map_err(|e| e.to_string())?;

    Ok(test)
}

#[tauri::command]
fn delete_water_test(state: State<AppState>, id: i64) -> Result<(), String> {
    let conn = state.db.lock().unwrap();

    conn.execute("DELETE FROM water_tests WHERE id = ?1", params![id])
        .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
fn analyze_water_test(state: State<AppState>, id: i64) -> Result<WaterAnalysis, String> {
    let test = get_water_test(state, id)?;

    // Analyze microbiological parameters
    let microbiological_status = if test.ecoli > 0.0 || test.total_coliforms > 0.0 {
        "CONTAMINATED"
    } else if test.enterococci > 0.0 || test.bacteria_22c > 100.0 || test.bacteria_37c > 20.0 {
        "NEEDS_ATTENTION"
    } else {
        "SAFE"
    };

    // Analyze nitrogen cycle
    let ammonia_val = test.ammonia.unwrap_or(0.0);
    let nitrogen_status = if ammonia_val > 0.25 || test.nitrite > 0.5 {
        "TOXIC"
    } else if ammonia_val > 0.0 || test.nitrite > 0.0 {
        "DETECTABLE"
    } else if test.nitrate > 40.0 {
        "HIGH_NITRATE"
    } else {
        "SAFE"
    };

    // Convert alkalinity and hardness from mg/L to °dH (divide by 17.848)
    let kh = test.total_alkalinity / 17.848;
    let gh = test.total_hardness / 17.848;

    let hardness_status = if kh < 2.0 {
        "TOO_SOFT"
    } else if gh > 20.0 {
        "VERY_HARD"
    } else if gh > 12.0 {
        "HARD"
    } else {
        "ACCEPTABLE"
    };

    // Analyze heavy metals
    let copper_val = test.copper.unwrap_or(0.0);
    let metals_status = if copper_val > 0.1 {
        "DANGEROUS"
    } else if copper_val > 0.02 {
        "HIGH_COPPER"
    } else if test.iron > 1.0 {
        "HIGH_IRON"
    } else if test.iron > 0.3 {
        "MODERATE_IRON"
    } else {
        "SAFE"
    };

    // Determine overall status
    let overall_status = if microbiological_status == "CONTAMINATED"
        || nitrogen_status == "TOXIC"
        || metals_status == "DANGEROUS"
    {
        "UNSAFE"
    } else if microbiological_status != "SAFE"
        || nitrogen_status != "SAFE"
        || metals_status != "SAFE"
    {
        "REQUIRES_TREATMENT"
    } else if hardness_status == "TOO_SOFT" || hardness_status == "VERY_HARD" {
        "NEEDS_ADJUSTMENT"
    } else {
        "SAFE"
    };

    // Generate recommendations
    let mut recommendations = Vec::new();

    if microbiological_status == "CONTAMINATED" {
        recommendations.push("CRITICAL: Bacterial contamination detected. Do not use water. Install UV sterilizer and chlorinate well.".to_string());
    }

    if nitrogen_status == "TOXIC" {
        recommendations.push("CRITICAL: Toxic ammonia or nitrite detected. Aerate water 48+ hours before use. Use Seachem Prime.".to_string());
    }

    if copper_val > 0.02 {
        recommendations.push(format!("CRITICAL: High copper detected ({:.3} mg/L). Install CuSorb filter or mix 50/50 with RO water.", copper_val));
    }

    if test.iron > 0.3 {
        recommendations.push(format!(
            "Iron level high ({:.2} mg/L). Aerate water 24-48 hours to precipitate iron.",
            test.iron
        ));
    }

    if gh > 12.0 {
        recommendations.push(format!(
            "Hard water (GH {:.1} °dH). Mix with RO water for soft-water species like angelfish.",
            gh
        ));
    }

    if kh < 2.0 {
        recommendations
            .push("Low buffering capacity (KH <2 °dH). Add KH buffer to stabilize pH.".to_string());
    }

    if test.nitrate > 40.0 {
        recommendations.push(format!(
            "High nitrate ({:.1} mg/L). Mix with RO water or increase water change frequency.",
            test.nitrate
        ));
    }

    // Placeholder for species compatibility (would integrate with fish database)
    let species_compatibility = vec![]; // This would be populated by comparing with fishSpecies.js data

    Ok(WaterAnalysis {
        test_id: id,
        overall_status: overall_status.to_string(),
        microbiological_status: microbiological_status.to_string(),
        nitrogen_status: nitrogen_status.to_string(),
        hardness_status: hardness_status.to_string(),
        metals_status: metals_status.to_string(),
        recommendations,
        species_compatibility,
    })
}

#[tauri::command]
fn save_treatment(state: State<AppState>, treatment: Treatment) -> Result<i64, String> {
    let conn = state.db.lock().unwrap();
    conn.execute(
        "INSERT INTO treatments (test_id, treatment_type, description, status, cost, completed_date, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        params![
            treatment.test_id,
            treatment.treatment_type,
            treatment.description,
            treatment.status,
            treatment.cost,
            treatment.completed_date,
            treatment.created_at
        ],
    ).map_err(|e| e.to_string())?;
    Ok(conn.last_insert_rowid())
}

#[tauri::command]
fn get_treatments_for_test(state: State<AppState>, test_id: i64) -> Result<Vec<Treatment>, String> {
    let conn = state.db.lock().unwrap();
    let mut stmt = conn
        .prepare("SELECT id, test_id, treatment_type, description, status, cost, completed_date, created_at FROM treatments WHERE test_id = ?1 ORDER BY created_at DESC")
        .map_err(|e| e.to_string())?;
    let treatments = stmt
        .query_map(params![test_id], |row| {
            Ok(Treatment {
                id: Some(row.get(0)?),
                test_id: row.get(1)?,
                treatment_type: row.get(2)?,
                description: row.get(3)?,
                status: row.get(4)?,
                cost: row.get(5).ok(),
                completed_date: row.get(6).ok(),
                created_at: row.get(7)?,
            })
        })
        .map_err(|e| e.to_string())?;
    let mut result = Vec::new();
    for t in treatments {
        result.push(t.map_err(|e| e.to_string())?);
    }
    Ok(result)
}

#[tauri::command]
fn update_treatment(
    state: State<AppState>,
    id: i64,
    status: String,
    completed_date: Option<String>,
) -> Result<(), String> {
    let conn = state.db.lock().unwrap();
    conn.execute(
        "UPDATE treatments SET status = ?1, completed_date = ?2 WHERE id = ?3",
        params![status, completed_date, id],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn delete_treatment(state: State<AppState>, id: i64) -> Result<(), String> {
    let conn = state.db.lock().unwrap();
    conn.execute("DELETE FROM treatments WHERE id = ?1", params![id])
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn save_pdf_file(path: String, data: Vec<u8>) -> Result<(), String> {
    std::fs::write(&path, &data).map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn open_print_report(html: String) -> Result<(), String> {
    let temp_dir = std::env::temp_dir();
    let file_path = temp_dir.join("water-test-report.html");
    std::fs::write(&file_path, html).map_err(|e| e.to_string())?;
    #[cfg(target_os = "macos")]
    std::process::Command::new("open")
        .arg(&file_path)
        .spawn()
        .map_err(|e| e.to_string())?;
    #[cfg(target_os = "windows")]
    std::process::Command::new("cmd")
        .args(["/C", "start", "", &file_path.to_string_lossy()])
        .spawn()
        .map_err(|e| e.to_string())?;
    #[cfg(target_os = "linux")]
    std::process::Command::new("xdg-open")
        .arg(&file_path)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            // Get the app data directory - this will work from anywhere
            let app_data_dir =
                app_data_dir(&app.config()).expect("Failed to get app data directory");

            // Create the directory if it doesn't exist
            std::fs::create_dir_all(&app_data_dir).expect("Failed to create app data directory");

            // Build the database path
            let db_path = app_data_dir.join("water_test_analyzer.db");

            println!("Database path: {:?}", db_path);

            // Initialize database connection
            let conn = Connection::open(&db_path).expect("Failed to open database");

            init_database(&conn).expect("Failed to initialize database");

            // Store the database in app state
            app.manage(AppState {
                db: Mutex::new(conn),
            });

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            save_water_test,
            get_all_water_tests,
            get_water_test,
            delete_water_test,
            analyze_water_test,
            open_print_report,
            save_pdf_file,
            save_treatment,
            get_treatments_for_test,
            update_treatment,
            delete_treatment
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
