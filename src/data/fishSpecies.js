// Fish Species Database - Base 41 Species for MMWC's Fish Room
// Note: Galaxy Rasboras = Celestial Pearl Danio (same species, listed once)

export const fishSpecies = [
  // 1. ANGELFISH
  {
    id: "angelfish",
    commonName: "Angelfish",
    scientificName: "Pterophyllum scalare",
    category: "Cichlid",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes: "Pairs form naturally, spawn on vertical surfaces, parental care",
    },
    waterParams: {
      temperature: { min: 78, max: 84, optimal: 82, unit: "°F", breeding: 82 },
      ph: { min: 6.0, max: 7.0, optimal: 6.5, breeding: 6.5 },
      gh: { min: 3, max: 8, optimal: 5, unit: "°dH", breeding: 5 },
      kh: { min: 2, max: 5, optimal: 3, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 150, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 10, optimal: 5, unit: "mg/L" },
      copper: { max: 0.005, critical: true, unit: "mg/L" },
    },
    notes:
      "Soft acidic water for breeding. Higher pH (6.5-7.5) acceptable for general keeping.",
  },
  // 2. BLACK NEON TETRA
  {
    id: "black-neon-tetra",
    commonName: "Black Neon Tetra",
    scientificName: "Hyphessobrycon herbertaxelrodi",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Easier to breed than neons, still requires soft water",
    },
    waterParams: {
      temperature: { min: 68, max: 80, optimal: 75, unit: "°F", breeding: 78 },
      ph: { min: 5.5, max: 7.5, optimal: 6.5, breeding: 6.0 },
      gh: { min: 2, max: 10, optimal: 5, unit: "°dH", breeding: 4 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 150, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "Hardier than regular neons. More tolerant of water conditions.",
  },
  // 3. BLACK PHANTOM TETRA
  {
    id: "black-phantom-tetra",
    commonName: "Black Phantom Tetra",
    scientificName: "Hyphessobrycon megalopterus",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Males display large dorsal fins, breed in soft water with plants",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 76, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 2, max: 10, optimal: 5, unit: "°dH", breeding: 4 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 180, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 25, optimal: 12, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "Peaceful schooling fish. Males have impressive black dorsal fin.",
  },
  // 4. BLACK SKIRT TETRA
  {
    id: "black-skirt-tetra",
    commonName: "Black Skirt Tetra",
    scientificName: "Gymnocorymbus ternetzi",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Very prolific, egg scatterers, adults will eat eggs",
    },
    waterParams: {
      temperature: { min: 68, max: 82, optimal: 75, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 7.5, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 12, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes: "Very hardy and adaptable. Good beginner breeding project.",
  },
  // 5. BLOODFIN TETRA
  {
    id: "bloodfin-tetra",
    commonName: "Bloodfin Tetra",
    scientificName: "Aphyocharax anisitsi",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Very easy to breed, dense planting recommended",
    },
    waterParams: {
      temperature: { min: 64, max: 82, optimal: 75, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 7.8, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 12, optimal: 7, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 450, optimal: 280, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Extremely hardy, tolerates wide temperature range. Excellent beginner fish.",
  },
  // 6. BRISTLENOSE PLECO
  {
    id: "bristlenose-pleco",
    commonName: "Bristlenose Pleco",
    scientificName: "Ancistrus sp.",
    category: "Catfish",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Cave spawners, male guards eggs/fry, very prolific",
    },
    waterParams: {
      temperature: { min: 68, max: 80, optimal: 74, unit: "°F", breeding: 76 },
      ph: { min: 6.5, max: 7.8, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 12, optimal: 7, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 450, optimal: 280, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Excellent algae eaters. Provide caves and driftwood. High oxygen demand.",
  },
  // 7. BUENOS AIRES TETRA
  {
    id: "buenos-aires-tetra",
    commonName: "Buenos Aires Tetra",
    scientificName: "Hyphessobrycon anisitsi",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, prolific breeders, adults eat eggs",
    },
    waterParams: {
      temperature: { min: 64, max: 82, optimal: 72, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 20, optimal: 12, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 15, optimal: 10, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 500, optimal: 300, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 50, optimal: 25, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Very hardy. Will eat live plants. Can be nippy. Tolerates wide temp range.",
  },
  // 8. CARDINAL TETRA
  {
    id: "cardinal-tetra",
    commonName: "Cardinal Tetra",
    scientificName: "Paracheirodon axelrodi",
    category: "Tetra",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Very Difficult",
      notes: "Similar to neons but more demanding. Rarely bred in captivity",
    },
    waterParams: {
      temperature: { min: 73, max: 81, optimal: 76, unit: "°F", breeding: 78 },
      ph: { min: 4.5, max: 6.5, optimal: 5.5, breeding: 5.0 },
      gh: { min: 1, max: 5, optimal: 2, unit: "°dH", breeding: 1 },
      kh: { min: 1, max: 3, optimal: 1, unit: "°dH", breeding: 1 },
      tds: { min: 40, max: 150, optimal: 60, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 10, optimal: 5, unit: "mg/L" },
      copper: { max: 0.005, critical: true, unit: "mg/L" },
    },
    notes:
      "Very soft blackwater conditions essential. More sensitive than neons.",
  },
  // 9. CELESTIAL PEARL DANIO
  {
    id: "celestial-pearl-danio",
    commonName: "Celestial Pearl Danio",
    scientificName: "Danio margaritatus",
    category: "Cyprinid",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes:
        "Small eggs, breed in planted tanks, separate adults after spawning",
    },
    waterParams: {
      temperature: { min: 71, max: 78, optimal: 75, unit: "°F", breeding: 76 },
      ph: { min: 6.5, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 350, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Also called Galaxy Rasbora. Need planted tank with hiding spots. Tiny and beautiful.",
  },
  // 10. CHERRY BARB
  {
    id: "cherry-barb",
    commonName: "Cherry Barb",
    scientificName: "Puntius titteya",
    category: "Barb",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, males display bright red colors when breeding",
    },
    waterParams: {
      temperature: { min: 73, max: 81, optimal: 77, unit: "°F", breeding: 79 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 6 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 4 },
      tds: { min: 150, max: 350, optimal: 220, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Peaceful and hardy. Males turn brilliant cherry red. Good community fish.",
  },
  // 11. CLOWN LOACH
  {
    id: "clown-loach",
    commonName: "Clown Loach",
    scientificName: "Chromobotia macracanthus",
    category: "Loach",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Very Difficult",
      notes: "Rarely breed in captivity, require massive tanks",
    },
    waterParams: {
      temperature: { min: 75, max: 86, optimal: 80, unit: "°F", breeding: 83 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      tds: { min: 150, max: 350, optimal: 220, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes:
      "Can grow to 12 inches. Need large tank (125+ gallons). Social - keep in groups of 5+.",
  },
  // 12. CONGO TETRA
  {
    id: "congo-tetra",
    commonName: "Congo Tetra",
    scientificName: "Phenacogrammus interruptus",
    category: "Tetra",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Difficult",
      notes: "Requires soft acidic water, plants for spawning",
    },
    waterParams: {
      temperature: { min: 73, max: 82, optimal: 77, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.0 },
      gh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 4 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 2 },
      tds: { min: 100, max: 300, optimal: 180, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes:
      "Beautiful iridescent scales. Needs larger tank (75+ gallons) and swimming space.",
  },
  // 13. CORYDORAS (VARIOUS)
  {
    id: "corydoras",
    commonName: "Corydoras (Various)",
    scientificName: "Corydoras spp.",
    category: "Catfish",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "T-position spawning, cool water change triggers breeding",
    },
    waterParams: {
      temperature: { min: 68, max: 78, optimal: 74, unit: "°F", breeding: 72 },
      ph: { min: 6.5, max: 7.8, optimal: 7.0, breeding: 7.0 },
      gh: { min: 4, max: 15, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 3, max: 12, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Bottom dwellers, need sand substrate. Very sensitive to copper and salt.",
  },
  // 14. DIAMOND TETRA
  {
    id: "diamond-tetra",
    commonName: "Diamond Tetra",
    scientificName: "Moenkhausia pittieri",
    category: "Tetra",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes: "Males display spectacularly, soft water preferred",
    },
    waterParams: {
      temperature: { min: 75, max: 82, optimal: 78, unit: "°F", breeding: 80 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 180, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "Colors develop with age. Needs stable water conditions.",
  },
  // 15. DWARF GOURAMI
  {
    id: "dwarf-gourami",
    commonName: "Dwarf Gourami",
    scientificName: "Trichogaster lalius",
    category: "Gourami",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes: "Bubble nest builders, males care for eggs",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 78, unit: "°F", breeding: 80 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 4, max: 10, optimal: 6, unit: "°dH", breeding: 6 },
      kh: { min: 3, max: 8, optimal: 5, unit: "°dH", breeding: 5 },
      tds: { min: 150, max: 350, optimal: 200, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "Sensitive to water quality. Prefers soft, slightly acidic water.",
  },
  // 16. DWARF SPOTTED DANIO
  {
    id: "dwarf-spotted-danio",
    commonName: "Dwarf Spotted Danio",
    scientificName: "Danio nigrofasciatus",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, breed readily, use marbles to protect eggs",
    },
    waterParams: {
      temperature: { min: 68, max: 75, optimal: 72, unit: "°F", breeding: 74 },
      ph: { min: 6.5, max: 7.5, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 10, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 350, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Small and peaceful. Active swimmers. Good for nano tanks (10+ gallons).",
  },
  // 17. EMBER TETRA
  {
    id: "ember-tetra",
    commonName: "Ember Tetra",
    scientificName: "Hyphessobrycon amandae",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Small eggs, dense planting helpful, separate adults after spawn",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 78, unit: "°F", breeding: 80 },
      ph: { min: 5.5, max: 7.0, optimal: 6.5, breeding: 6.5 },
      gh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 180, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "Tiny fish, peaceful. Colors intensify in soft acidic water.",
  },
  // 18. EMPEROR TETRA
  {
    id: "emperor-tetra",
    commonName: "Emperor Tetra",
    scientificName: "Nematobrycon palmeri",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Readily breed in planted tanks, males display to females",
    },
    waterParams: {
      temperature: { min: 73, max: 81, optimal: 77, unit: "°F", breeding: 78 },
      ph: { min: 5.5, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 180, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 25, optimal: 12, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "Peaceful, distinctive purple coloration. Good community fish.",
  },
  // 19. GERMAN BLUE RAM
  {
    id: "german-blue-ram",
    commonName: "German Blue Ram",
    scientificName: "Mikrogeophagus ramirezi",
    category: "Cichlid",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes: "Pairs form naturally, spawn on flat surfaces, parental care",
    },
    waterParams: {
      temperature: { min: 78, max: 85, optimal: 82, unit: "°F", breeding: 84 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.0 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 6 },
      kh: { min: 3, max: 10, optimal: 5, unit: "°dH", breeding: 4 },
      tds: { min: 150, max: 300, optimal: 200, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes:
      "Sensitive to water quality. Need warm water and pristine conditions. Beautiful colors.",
  },
  // 20. GIANT DANIO
  {
    id: "giant-danio",
    commonName: "Giant Danio",
    scientificName: "Devario aequipinnatus",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, breed in groups, very prolific",
    },
    waterParams: {
      temperature: { min: 68, max: 75, optimal: 72, unit: "°F", breeding: 74 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 400, optimal: 280, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Largest danio species (4-5 inches). Need large tank (55+ gallons). Very active swimmers.",
  },
  // 21. GLOWLIGHT DANIO
  {
    id: "glowlight-danio",
    commonName: "Glowlight Danio",
    scientificName: "Danio choprae",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Egg scatterers, need fine-leaved plants for spawning",
    },
    waterParams: {
      temperature: { min: 68, max: 75, optimal: 72, unit: "°F", breeding: 74 },
      ph: { min: 6.0, max: 7.5, optimal: 6.8, breeding: 6.5 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      tds: { min: 150, max: 350, optimal: 220, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Brilliant orange stripes. Peaceful and active. Prefer soft slightly acidic water.",
  },
  // 22. GLOWLIGHT TETRA
  {
    id: "glowlight-tetra",
    commonName: "Glowlight Tetra",
    scientificName: "Hemigrammus erythrozonus",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Soft water helpful but not essential, low light for spawning",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 77, unit: "°F", breeding: 80 },
      ph: { min: 5.5, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 4 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 300, optimal: 180, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 25, optimal: 12, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes:
      'Peaceful schooling fish. Orange stripe "glows" under proper lighting.',
  },
  // 23. GUPPY
  {
    id: "guppy",
    commonName: "Guppy",
    scientificName: "Poecilia reticulata",
    category: "Livebearer",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Very Easy",
      notes: "Livebearers, prolific breeders, separate fry from adults",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 76, unit: "°F", breeding: 78 },
      ph: { min: 7.0, max: 8.2, optimal: 7.5, breeding: 7.5 },
      gh: { min: 8, max: 20, optimal: 12, unit: "°dH", breeding: 12 },
      kh: { min: 6, max: 15, optimal: 10, unit: "°dH", breeding: 10 },
      tds: { min: 200, max: 600, optimal: 400, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Hardy fish, prefer harder alkaline water. Irish well water often ideal.",
  },
  // 24. HARLEQUIN RASBORA
  {
    id: "harlequin-rasbora",
    commonName: "Harlequin Rasbora",
    scientificName: "Trigonostigma heteromorpha",
    category: "Rasbora",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Spawn on underside of broad leaves, soft acidic water preferred",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 77, unit: "°F", breeding: 80 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.0 },
      gh: { min: 2, max: 10, optimal: 5, unit: "°dH", breeding: 4 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 2 },
      tds: { min: 80, max: 280, optimal: 140, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes:
      "Very peaceful, excellent community fish. Appreciates blackwater conditions.",
  },
  // 25. KISSING GOURAMI
  {
    id: "kissing-gourami",
    commonName: "Kissing Gourami",
    scientificName: "Helostoma temminckii",
    category: "Gourami",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Difficult",
      notes: "Large breeding tank required, eggs float, difficult to raise fry",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 77, unit: "°F", breeding: 79 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 20, optimal: 10, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 15, optimal: 8, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 500, optimal: 300, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Can grow large (12 inches). Hardy but territorial. Need large tank (75+ gallons).",
  },
  // 26. KRIBENSIS
  {
    id: "kribensis",
    commonName: "Kribensis",
    scientificName: "Pelvicachromis pulcher",
    category: "Cichlid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Very Easy",
      notes:
        "Cave spawners, excellent parents, breed readily in community tanks",
    },
    waterParams: {
      temperature: { min: 74, max: 82, optimal: 78, unit: "°F", breeding: 80 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Hardy and adaptable. Great beginner cichlid. Provide caves for spawning.",
  },
  // 27. LEOPARD DANIO
  {
    id: "leopard-danio",
    commonName: "Leopard Danio",
    scientificName: "Danio rerio var. frankei",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, breed same as zebra danios, very prolific",
    },
    waterParams: {
      temperature: { min: 64, max: 75, optimal: 70, unit: "°F", breeding: 72 },
      ph: { min: 6.5, max: 7.5, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Spotted variety of zebra danio. Very hardy and active. Great beginner fish.",
  },
  // 28. NEON TETRA
  {
    id: "neon-tetra",
    commonName: "Neon Tetra",
    scientificName: "Paracheirodon innesi",
    category: "Tetra",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Difficult",
      notes: "Requires very soft acidic water, low light, eggs light-sensitive",
    },
    waterParams: {
      temperature: { min: 68, max: 79, optimal: 74, unit: "°F", breeding: 72 },
      ph: { min: 5.0, max: 7.0, optimal: 6.0, breeding: 5.5 },
      gh: { min: 1, max: 6, optimal: 2, unit: "°dH", breeding: 2 },
      kh: { min: 1, max: 4, optimal: 2, unit: "°dH", breeding: 1 },
      tds: { min: 50, max: 200, optimal: 80, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 10, optimal: 5, unit: "mg/L" },
      copper: { max: 0.005, critical: true, unit: "mg/L" },
    },
    notes:
      "Breeding requires RO water. General keeping tolerates harder water (up to GH 10).",
  },
  // 29. OTOCINCLUS
  {
    id: "otocinclus",
    commonName: "Otocinclus",
    scientificName: "Otocinclus affinis",
    category: "Catfish",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Difficult",
      notes: "Rarely breed in captivity, requires pristine conditions",
    },
    waterParams: {
      temperature: { min: 68, max: 79, optimal: 74, unit: "°F", breeding: 76 },
      ph: { min: 6.0, max: 7.5, optimal: 6.8, breeding: 6.5 },
      gh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      kh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      tds: { min: 100, max: 250, optimal: 150, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.005, critical: true, unit: "mg/L" },
    },
    notes:
      "Excellent algae eaters. Very sensitive to copper and medications. Need mature tanks.",
  },
  // 30. PEARL DANIO
  {
    id: "pearl-danio",
    commonName: "Pearl Danio",
    scientificName: "Danio albolineatus",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, breed readily, protect eggs with marbles",
    },
    waterParams: {
      temperature: { min: 68, max: 77, optimal: 72, unit: "°F", breeding: 75 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 400, optimal: 280, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Iridescent pearl-like scales. Hardy and peaceful. Good community fish.",
  },
  // 31. PEARL GOURAMI
  {
    id: "pearl-gourami",
    commonName: "Pearl Gourami",
    scientificName: "Trichopodus leerii",
    category: "Gourami",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Moderate",
      notes: "Bubble nest builders, peaceful species, warm water for breeding",
    },
    waterParams: {
      temperature: { min: 75, max: 82, optimal: 78, unit: "°F", breeding: 80 },
      ph: { min: 6.0, max: 7.5, optimal: 6.5, breeding: 6.5 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 10, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 20, optimal: 10, unit: "mg/L" },
      copper: { max: 0.01, unit: "mg/L" },
    },
    notes: "More tolerant than dwarf gouramis. Beautiful display fish.",
  },
  // 32. PLATY
  {
    id: "platy",
    commonName: "Platy",
    scientificName: "Xiphophorus maculatus",
    category: "Livebearer",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Very Easy",
      notes: "Livebearers, breed constantly, many color varieties",
    },
    waterParams: {
      temperature: { min: 70, max: 82, optimal: 75, unit: "°F", breeding: 77 },
      ph: { min: 7.0, max: 8.2, optimal: 7.5, breeding: 7.5 },
      gh: { min: 10, max: 28, optimal: 15, unit: "°dH", breeding: 15 },
      kh: { min: 8, max: 20, optimal: 12, unit: "°dH", breeding: 12 },
      tds: { min: 250, max: 700, optimal: 400, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 50, optimal: 25, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Extremely hardy and prolific. Perfect beginner fish. Irish well water often ideal.",
  },
  // 33. RED EYE TETRA
  {
    id: "red-eye-tetra",
    commonName: "Red Eye Tetra",
    scientificName: "Moenkhausia sanctaefilomenae",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, prolific breeders, hardy species",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 76, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 7.8, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes: "Large active tetra. Distinctive red eye. Very hardy and adaptable.",
  },
  // 34. ROSY BARB
  {
    id: "rosy-barb",
    commonName: "Rosy Barb",
    scientificName: "Pethia conchonius",
    category: "Barb",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Very Easy",
      notes: "Prolific breeders, egg scatterers, breed readily",
    },
    waterParams: {
      temperature: { min: 64, max: 72, optimal: 68, unit: "°F", breeding: 70 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 400, optimal: 280, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Very hardy, tolerates cooler water. Males develop bright rosy color. Active swimmers.",
  },
  // 35. RUMMY-NOSE TETRA
  {
    id: "rummy-nose-tetra",
    commonName: "Rummy-nose Tetra",
    scientificName: "Hemigrammus rhodostomus",
    category: "Tetra",
    difficulty: "Intermediate",
    breeding: {
      difficulty: "Difficult",
      notes: "Soft acidic water required, low light, separate eggs immediately",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 76, unit: "°F", breeding: 78 },
      ph: { min: 5.5, max: 7.0, optimal: 6.5, breeding: 6.0 },
      gh: { min: 2, max: 8, optimal: 4, unit: "°dH", breeding: 3 },
      kh: { min: 1, max: 6, optimal: 3, unit: "°dH", breeding: 2 },
      tds: { min: 80, max: 250, optimal: 120, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 15, optimal: 5, unit: "mg/L" },
      copper: { max: 0.005, critical: true, unit: "mg/L" },
    },
    notes: "Excellent water quality indicator - red nose fades if stressed.",
  },
  // 36. SERPAE TETRA
  {
    id: "serpae-tetra",
    commonName: "Serpae Tetra",
    scientificName: "Hyphessobrycon eques",
    category: "Tetra",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Prolific breeders, can be semi-aggressive, separate pairs",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 76, unit: "°F", breeding: 78 },
      ph: { min: 6.0, max: 7.5, optimal: 6.8, breeding: 6.8 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 7 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 5 },
      tds: { min: 150, max: 350, optimal: 220, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes: "Active fish, may nip fins of slower tank mates.",
  },
  // 37. SILVER DOLLAR
  {
    id: "silver-dollar",
    commonName: "Silver Dollar",
    scientificName: "Metynnis argenteus",
    category: "Characin",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Moderate",
      notes: "Egg scatterers, breed in groups, will eat plants and eggs",
    },
    waterParams: {
      temperature: { min: 75, max: 82, optimal: 78, unit: "°F", breeding: 80 },
      ph: { min: 6.0, max: 7.5, optimal: 6.8, breeding: 6.5 },
      gh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 6 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 4 },
      tds: { min: 150, max: 350, optimal: 220, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Herbivorous, will eat live plants. Need large tank (75+ gallons). Keep in groups of 5+.",
  },
  // 38. SWORDTAIL
  {
    id: "swordtail",
    commonName: "Swordtail",
    scientificName: "Xiphophorus hellerii",
    category: "Livebearer",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Very Easy",
      notes: "Livebearers, extremely prolific, separate fry immediately",
    },
    waterParams: {
      temperature: { min: 72, max: 82, optimal: 75, unit: "°F", breeding: 78 },
      ph: { min: 7.0, max: 8.4, optimal: 7.5, breeding: 7.5 },
      gh: { min: 10, max: 25, optimal: 15, unit: "°dH", breeding: 15 },
      kh: { min: 8, max: 20, optimal: 12, unit: "°dH", breeding: 12 },
      tds: { min: 250, max: 700, optimal: 450, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 50, optimal: 25, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Hardy fish, prefer hard alkaline water. Can tolerate some salt. Males develop sword.",
  },
  // 39. TIGER BARB
  {
    id: "tiger-barb",
    commonName: "Tiger Barb",
    scientificName: "Puntigrus tetrazona",
    category: "Barb",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes:
        "Egg scatterers, breed in groups, adults eat eggs so separate after spawning",
    },
    waterParams: {
      temperature: { min: 68, max: 79, optimal: 74, unit: "°F", breeding: 77 },
      ph: { min: 6.0, max: 8.0, optimal: 6.5, breeding: 6.5 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 8 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Active and hardy. Can be fin nippers - keep in groups of 6+. Avoid with long-finned fish.",
  },
  // 40. WHITE CLOUD MOUNTAIN MINNOW
  {
    id: "white-cloud-mountain-minnow",
    commonName: "White Cloud Mountain Minnow",
    scientificName: "Tanichthys albonubes",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Very Easy",
      notes: "Continuous spawners, breed readily in planted tanks",
    },
    waterParams: {
      temperature: { min: 60, max: 72, optimal: 68, unit: "°F", breeding: 68 },
      ph: { min: 6.0, max: 8.0, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 15, optimal: 10, unit: "°dH", breeding: 10 },
      kh: { min: 4, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 40, optimal: 20, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Extremely hardy. Tolerates unheated tanks. Perfect for beginners. Beautiful coloration.",
  },
  // 41. ZEBRA DANIO
  {
    id: "zebra-danio",
    commonName: "Zebra Danio",
    scientificName: "Danio rerio",
    category: "Cyprinid",
    difficulty: "Beginner",
    breeding: {
      difficulty: "Easy",
      notes: "Egg scatterers, breed in groups, separate eggs from adults",
    },
    waterParams: {
      temperature: { min: 64, max: 75, optimal: 70, unit: "°F", breeding: 72 },
      ph: { min: 6.5, max: 7.5, optimal: 7.0, breeding: 7.0 },
      gh: { min: 5, max: 12, optimal: 8, unit: "°dH", breeding: 8 },
      kh: { min: 3, max: 10, optimal: 6, unit: "°dH", breeding: 6 },
      tds: { min: 150, max: 400, optimal: 250, unit: "mg/L" },
      ammonia: { max: 0, critical: true },
      nitrite: { max: 0, critical: true },
      nitrate: { max: 30, optimal: 15, unit: "mg/L" },
      copper: { max: 0.02, unit: "mg/L" },
    },
    notes:
      "Very hardy, tolerant of cooler temperatures. Excellent for beginners.",
  },
];

// Helper functions
export function getSpeciesByID(id) {
  return fishSpecies.find((species) => species.id === id);
}

export function getAllSpeciesNames() {
  return fishSpecies.map((species) => ({
    id: species.id,
    commonName: species.commonName,
    scientificName: species.scientificName,
  }));
}

export function getSpeciesByDifficulty(difficulty) {
  return fishSpecies.filter((species) => species.difficulty === difficulty);
}

export function getSpeciesByCategory(category) {
  return fishSpecies.filter((species) => species.category === category);
}
