// Sample Water Test Data
// Represents 3 common Irish well water scenarios

export const sampleTests = [
  {
    // Sample 1: Typical Hard Irish Well Water (Good for Livebearers)
    id: null,
    test_date: "2025-01-15",
    lab_name: "Science Direct Ltd",
    sample_location: "Well head - Main property well",

    // Microbiological - Clean water
    ecoli: 0,
    total_coliforms: 0,
    enterococci: 0,
    bacteria_22c: 45,
    bacteria_37c: 12,

    // Chemistry - Hard alkaline water (typical Irish limestone well)
    ph: 7.8,
    conductivity: 650,
    tds: 380,
    total_alkalinity: 215, // ~12 °dH KH
    total_hardness: 286, // ~16 °dH GH
    iron: 0.15,
    manganese: 0.03,
    nitrate: 8.5,
    nitrite: 0,
    chlorine_total: 0,
    chlorine_free: 0,
    turbidity: 0.8,

    // Subcontracted parameters
    ammonia: 0,
    copper: 0.003,
    calcium: 85,
    magnesium: 22,
    phosphate: 0.08,

    notes:
      "Sample Test 1: Typical Irish limestone well water. Perfect for guppies, platies, swordtails. Would need RO mixing for angelfish breeding.",
    created_at: new Date("2025-01-15T10:30:00").toISOString(),
  },

  {
    // Sample 2: Soft Water (After RO Treatment) - Good for Angelfish/Tetras
    id: null,
    test_date: "2025-01-20",
    lab_name: "Science Direct Ltd",
    sample_location: "RO-treated water (50% well + 50% RO, remineralized)",

    // Microbiological - Clean
    ecoli: 0,
    total_coliforms: 0,
    enterococci: 0,
    bacteria_22c: 18,
    bacteria_37c: 5,

    // Chemistry - Soft water ideal for breeding
    ph: 6.8,
    conductivity: 280,
    tds: 165,
    total_alkalinity: 72, // ~4 °dH KH
    total_hardness: 107, // ~6 °dH GH
    iron: 0.08,
    manganese: 0.02,
    nitrate: 5.2,
    nitrite: 0,
    chlorine_total: 0,
    chlorine_free: 0,
    turbidity: 0.3,

    // Subcontracted parameters
    ammonia: 0,
    copper: 0.002,
    calcium: 32,
    magnesium: 8,
    phosphate: 0.15,

    notes:
      "Sample Test 2: RO-treated and remineralized water. Ideal for angelfish breeding, tetras, and planted tanks.",
    created_at: new Date("2025-01-20T14:15:00").toISOString(),
  },

  {
    // Sample 3: Problem Water (High Iron, Slight Contamination)
    id: null,
    test_date: "2025-01-25",
    lab_name: "Science Direct Ltd",
    sample_location: "Well head - After heavy rain event",

    // Microbiological - Slight contamination (needs treatment)
    ecoli: 0,
    total_coliforms: 2, // Slight contamination
    enterococci: 0,
    bacteria_22c: 145,
    bacteria_37c: 28,

    // Chemistry - High iron, very hard water
    ph: 7.9,
    conductivity: 720,
    tds: 425,
    total_alkalinity: 251, // ~14 °dH KH
    total_hardness: 358, // ~20 °dH GH
    iron: 0.85, // High iron
    manganese: 0.08,
    nitrate: 15.3,
    nitrite: 0,
    chlorine_total: 0,
    chlorine_free: 0,
    turbidity: 2.5,

    // Subcontracted parameters
    ammonia: 0.05, // Trace ammonia
    copper: 0.004,
    calcium: 105,
    magnesium: 28,
    phosphate: 0.25,

    notes:
      "Sample Test 3: Problem water after heavy rain. Shows bacterial contamination and high iron. Requires UV sterilization and iron removal treatment.",
    created_at: new Date("2025-01-25T09:00:00").toISOString(),
  },
];

// Function to generate additional random test data
export function generateRandomTest(scenario = "typical") {
  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() - Math.floor(Math.random() * 365));

  let test = {
    id: null,
    test_date: baseDate.toISOString().split("T")[0],
    lab_name: "Science Direct Ltd",
    sample_location: "Well head",
    created_at: baseDate.toISOString(),
  };

  if (scenario === "typical") {
    // Typical Irish hard water with variations
    test = {
      ...test,
      ecoli: 0,
      total_coliforms: 0,
      enterococci: 0,
      bacteria_22c: 20 + Math.random() * 60,
      bacteria_37c: 5 + Math.random() * 15,
      ph: 7.5 + Math.random() * 0.6,
      conductivity: 600 + Math.random() * 150,
      tds: 350 + Math.random() * 100,
      total_alkalinity: 180 + Math.random() * 70,
      total_hardness: 250 + Math.random() * 100,
      iron: 0.1 + Math.random() * 0.3,
      manganese: 0.02 + Math.random() * 0.05,
      nitrate: 5 + Math.random() * 15,
      nitrite: 0,
      chlorine_total: 0,
      chlorine_free: 0,
      turbidity: 0.5 + Math.random() * 1.5,
      ammonia: 0,
      copper: 0.001 + Math.random() * 0.005,
      calcium: 70 + Math.random() * 40,
      magnesium: 15 + Math.random() * 15,
      phosphate: 0.05 + Math.random() * 0.15,
      notes: "Randomly generated typical Irish well water test",
    };
  }

  return test;
}
