/* =============================================================
   SMART CROP CARE ADVISOR — script.js
   Pure Vanilla JS ES6 | No external libraries
   ============================================================= */

'use strict';

/* =============================================
   1. CROP DATABASE
   ============================================= */
const CROP_DB = {
  rice: {
    name: 'Rice',
    emoji: '🌾',
    season: 'Kharif (Jun–Nov)',
    soil: 'Clayey loam, Waterlogged',
    yieldPotential: '4–6 tonnes/acre',
    fertilizers: [
      { name: 'Urea (N)', stage: 'Basal & Top Dressing', qty: '100–120 kg/acre', icon: '🧪' },
      { name: 'DAP (P₂O₅)', stage: 'Basal Application', qty: '50–60 kg/acre', icon: '🧫' },
      { name: 'MOP (K₂O)', stage: 'Basal Application', qty: '40–50 kg/acre', icon: '⚗️' },
      { name: 'Zinc Sulphate', stage: '2 weeks after transplanting', qty: '10 kg/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Chlorpyrifos 20 EC', pest: 'Stem Borer', method: 'Spray on foliage', icon: '🛡️' },
      { name: 'Carbofuran 3G', pest: 'Root Knot Nematode', method: 'Soil incorporation', icon: '🌱' },
      { name: 'Propiconazole 25 EC', pest: 'Blast & Sheath Blight', method: 'Foliar spray', icon: '💦' },
      { name: 'Imidacloprid 17.8 SL', pest: 'BPH (Brown Planthopper)', method: 'Spray at base', icon: '🐛' },
    ],
    diseases: [
      { name: 'Rice Blast', symptoms: 'Diamond-shaped lesions on leaves and nodes; neck rot causing head drop.', prevention: 'Resistant varieties, seed treatment with Carbendazim, reduce N fertilizer excess.' },
      { name: 'Bacterial Leaf Blight', symptoms: 'Water-soaked yellowing from leaf tips; milky ooze on cut edges.', prevention: 'Copper-based bactericide, avoid flood water entry, use certified seeds.' },
      { name: 'Brown Spot', symptoms: 'Oval brown spots with yellow halos on leaves and glumes.', prevention: 'Apply Mancozeb 75 WP; maintain balanced nutrition especially K.' },
      { name: 'Sheath Blight', symptoms: 'Oval/irregular lesions on sheath near waterline; web-like fungal growth.', prevention: 'Validamycin spray; reduce plant density; avoid excess N.' },
    ],
    water: {
      frequency: 'Continuous flooding or alternate wetting & drying (AWD)',
      total: '1000–2000 mm/season',
      critical: 'Tillering, Panicle initiation, Flowering',
      advice: 'AWD method saves 30% water without yield loss. Keep 2–5 cm standing water during critical stages.',
    },
    tips: [
      'Transplant seedlings aged 25–30 days for best root establishment.',
      'Apply weedicide at 3–5 days after transplanting (pre-emergence) to control weeds early.',
      'Green manure (Dhaincha) incorporation 3 weeks before transplanting enhances soil health.',
      'Monitor BPH populations weekly; use pheromone traps to reduce insecticide use.',
      'Harvest when 80% grains are golden yellow for optimal grain quality and yield.',
    ],
    fertilizerBase: { n: 100, p: 50, k: 40 }, // kg per acre
  },

  wheat: {
    name: 'Wheat',
    emoji: '🌿',
    season: 'Rabi (Oct–Mar)',
    soil: 'Loam to Clay Loam, Well-drained',
    yieldPotential: '5–7 tonnes/acre',
    fertilizers: [
      { name: 'Urea (N)', stage: 'Basal + 1st & 2nd irrigation', qty: '130–150 kg/acre', icon: '🧪' },
      { name: 'DAP', stage: 'Basal at sowing', qty: '60–65 kg/acre', icon: '🧫' },
      { name: 'Muriate of Potash', stage: 'Basal at sowing', qty: '35–40 kg/acre', icon: '⚗️' },
      { name: 'Sulphur (S)', stage: 'Basal application', qty: '10–15 kg/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Mancozeb 75 WP', pest: 'Rust diseases', method: 'Foliar spray at 2.5 g/L', icon: '🛡️' },
      { name: 'Tebuconazole 25.9 EC', pest: 'Loose Smut & Karnal Bunt', method: 'Seed treatment', icon: '🌱' },
      { name: 'Dimethoate 30 EC', pest: 'Aphids', method: 'Spray on crop canopy', icon: '💦' },
      { name: 'Clodinafop 15 WP', pest: 'Narrow-leaf weeds', method: 'Herbicidal spray at tillering', icon: '🌾' },
    ],
    diseases: [
      { name: 'Yellow Rust (Stripe Rust)', symptoms: 'Yellow pustules in stripes on leaves and sheaths; severe at cool temperatures.', prevention: 'Resistant cultivars; Propiconazole or Mancozeb spray at first appearance.' },
      { name: 'Brown Rust (Leaf Rust)', symptoms: 'Circular orange-brown pustules on upper leaf surface.', prevention: 'Timely sowing; apply Triadimefon 25 WP fungicide.' },
      { name: 'Loose Smut', symptoms: 'Ears replaced by smutted mass; spreads via infected grains.', prevention: 'Seed treatment with Carboxin + Thiram; use certified seeds.' },
      { name: 'Karnal Bunt', symptoms: 'Partial conversion of grain to black powder with fishy smell.', prevention: 'Seed treatment; sow before mid-November in North India.' },
    ],
    water: {
      frequency: '5–6 irrigations at critical stages',
      total: '400–450 mm/season',
      critical: 'Crown root initiation, Tillering, Jointing, Boot, Flowering, Grain filling',
      advice: 'First irrigation (CRI) at 20–25 days after sowing is most critical. Never skip it.',
    },
    tips: [
      'Sow in the second fortnight of October/November for timely-sown conditions.',
      'Seed rate: 40–45 kg/acre for normal sowing; increase to 50 kg/acre for late sowing.',
      'Deep ploughing before sowing reduces weed seed bank and improves soil structure.',
      'Top dress Urea at first irrigation (CRI stage) for best nitrogen use efficiency.',
      'Harvest at full maturity (grain moisture ~14%) to prevent shattering losses.',
    ],
    fertilizerBase: { n: 130, p: 60, k: 35 },
  },

  maize: {
    name: 'Maize (Corn)',
    emoji: '🌽',
    season: 'Kharif & Rabi',
    soil: 'Sandy Loam to Loam, Well-drained',
    yieldPotential: '6–10 tonnes/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Split: Basal + 30 DAS + 45 DAS', qty: '120–140 kg/acre', icon: '🧪' },
      { name: 'DAP', stage: 'Basal at sowing', qty: '55–60 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal application', qty: '40–45 kg/acre', icon: '⚗️' },
      { name: 'Zinc Sulphate', stage: 'Basal or foliar spray', qty: '10 kg/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Emamectin Benzoate 5 SG', pest: 'Fall Army Worm (FAW)', method: 'Direct spray into whorl', icon: '🛡️' },
      { name: 'Chlorpyrifos 20 EC', pest: 'Stem Borer', method: 'Whorl application', icon: '🌱' },
      { name: 'Atrazine 50 WP', pest: 'Broadleaf & grass weeds', method: 'Pre-emergence herbicide', icon: '💦' },
      { name: 'Metalaxyl + Mancozeb', pest: 'Downy Mildew', method: 'Seed treatment & foliar spray', icon: '🐛' },
    ],
    diseases: [
      { name: 'Turcicum Leaf Blight', symptoms: 'Long, elliptical tan lesions with wavy margins on leaves.', prevention: 'Resistant hybrids; Mancozeb spray at first symptom appearance.' },
      { name: 'Maydis Leaf Blight', symptoms: 'Tan, rectangular lesions bounded by veins; yellowish in early stages.', prevention: 'Fungicide spray; crop rotation; remove infected debris.' },
      { name: 'Fall Army Worm', symptoms: 'Ragged feeding damage in whorl; characteristic "window pane" effect; frass.', prevention: 'Emamectin Benzoate, Spinetoram spray; use pheromone traps for monitoring.' },
      { name: 'Downy Mildew', symptoms: 'Pale green streaks; downy growth on leaf underside; systemic infection.', prevention: 'Metalaxyl seed treatment; use resistant varieties.' },
    ],
    water: {
      frequency: '7–10 irrigations depending on season',
      total: '500–800 mm/season',
      critical: 'Germination, Knee height, Tasseling, Silking, Grain filling',
      advice: 'Silking and grain filling stages are most drought-sensitive. Water stress during tasseling can reduce yield by 30–50%.',
    },
    tips: [
      'Use certified hybrid seeds for 20–30% higher yield compared to open-pollinated varieties.',
      'Plant spacing: 60×25 cm or 75×20 cm for optimal plant population (20,000–22,000 plants/acre).',
      'Monitor for Fall Army Worm from germination; economic threshold is 10–15% leaf damage.',
      'Detassel male rows in seed production; in grain production, retain all tassels.',
      'Harvest when husk turns brown and grain moisture drops to 28–30%; dry to 14% before storage.',
    ],
    fertilizerBase: { n: 120, p: 55, k: 40 },
  },

  cotton: {
    name: 'Cotton',
    emoji: '☁️',
    season: 'Kharif (Apr–Nov)',
    soil: 'Black Cotton Soil (Vertisol), Deep loam',
    yieldPotential: '8–12 quintals/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Basal + 2 split top dressings', qty: '100–130 kg/acre', icon: '🧪' },
      { name: 'DAP', stage: 'Basal at sowing', qty: '50 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal + Boll development', qty: '40–50 kg/acre', icon: '⚗️' },
      { name: 'Magnesium Sulphate', stage: 'Foliar spray at flowering', qty: '10 kg in 200L water/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Spinosad 45 SC', pest: 'Bollworm complex', method: 'Spray at 0.5 ml/L water', icon: '🛡️' },
      { name: 'Thiamethoxam 25 WG', pest: 'Whitefly & Jassid', method: 'Foliar spray; rotate chemistries', icon: '🌱' },
      { name: 'Abamectin 1.8 EC', pest: 'Mites (Tetranychids)', method: 'Spray on leaf undersurface', icon: '💦' },
      { name: 'Profenofos 50 EC', pest: 'Tobacco Caterpillar', method: 'Spray on infested foliage', icon: '🐛' },
    ],
    diseases: [
      { name: 'Cotton Leaf Curl Virus (CLCuD)', symptoms: 'Upward/downward leaf curling; enations on underside; stunting.', prevention: 'Use tolerant Bt-cotton varieties; control whitefly vector with Imidacloprid seed treatment.' },
      { name: 'Alternaria Leaf Spot', symptoms: 'Circular brown spots with concentric rings; defoliation in severe cases.', prevention: 'Mancozeb 75 WP spray; crop rotation; remove infected debris.' },
      { name: 'Fusarium Wilt', symptoms: 'Yellowing and wilting from lower leaves; brown vascular discoloration.', prevention: 'Resistant varieties; Trichoderma soil treatment; avoid waterlogging.' },
      { name: 'Bacterial Blight (Angular Leaf Spot)', symptoms: 'Angular water-soaked spots with yellow halos; black arm symptom on petioles.', prevention: 'Streptocycline + Copper oxychloride spray; use disease-free seeds.' },
    ],
    water: {
      frequency: '8–10 irrigations; avoid waterlogging',
      total: '500–750 mm/season',
      critical: 'Germination, Square formation, Flowering, Boll development',
      advice: 'Drip irrigation saves 30–40% water and reduces disease incidence. Avoid over-irrigation which promotes Fusarium wilt.',
    },
    tips: [
      'Use Bt-cotton hybrids for better bollworm protection and higher yield potential.',
      'Plant early (April–May) in short-season varieties to avoid excessive pest pressure.',
      'Grow border crops like Marigold and Sorghum to act as trap crops for bollworm.',
      'Practice IPM: use pheromone traps (1/acre) to monitor and reduce pesticide use.',
      'Pick cotton in multiple rounds as bolls open for better fiber quality and higher price.',
    ],
    fertilizerBase: { n: 100, p: 50, k: 40 },
  },

  sugarcane: {
    name: 'Sugarcane',
    emoji: '🎋',
    season: 'Plant: Oct–Nov; Ratoon: Feb–Mar',
    soil: 'Deep Loam to Clay Loam, Good drainage',
    yieldPotential: '30–40 tonnes/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Split: Basal + 3rd month + 5th month', qty: '200–220 kg/acre', icon: '🧪' },
      { name: 'SSP (Super Phosphate)', stage: 'Basal at planting', qty: '100–120 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal + Grand growth phase', qty: '60–80 kg/acre', icon: '⚗️' },
      { name: 'Press Mud / FYM', stage: 'Basal soil incorporation', qty: '4–5 tonnes/acre', icon: '🌿' },
    ],
    pesticides: [
      { name: 'Chlorpyrifos 20 EC', pest: 'Early Shoot Borer', method: 'Soil drench at 4–6 weeks', icon: '🛡️' },
      { name: 'Carbofuran 3G', pest: 'White Grub & Termite', method: 'Soil incorporation at planting', icon: '🌱' },
      { name: 'Trichoderma viride', pest: 'Red Rot (biocontrol)', method: 'Sets soaking before planting', icon: '💦' },
      { name: 'Fenvalerate 20 EC', pest: 'Pyrilla (Planthopper)', method: 'Foliar spray at outbreak', icon: '🐛' },
    ],
    diseases: [
      { name: 'Red Rot', symptoms: 'Internal reddening of cane with white patches; sour smell; hollow stalk.', prevention: 'Resistant varieties; hot water treatment of setts at 50°C for 30 min.' },
      { name: 'Smut', symptoms: 'Black whip-like structure emerging from top of plant instead of shoots.', prevention: 'Healthy seed setts; hot water treatment; remove and destroy affected plants.' },
      { name: 'Wilt', symptoms: 'Drying from top; dried leaves; stalk shows reddish discoloration inside.', prevention: 'Good drainage; resistant varieties; Trichoderma biofungicide soil treatment.' },
      { name: 'Grassy Shoot Disease', symptoms: 'Profuse tillering with thin, pale, grass-like shoots; virescence.', prevention: 'Use disease-free setts; phytosanitation; heat treatment of planting material.' },
    ],
    water: {
      frequency: 'Every 7–10 days initially; 15–20 days in maturity',
      total: '1200–1500 mm/season',
      critical: 'Germination, Grand growth phase, Sugar ripening',
      advice: 'Drip irrigation with fertigation increases sugar recovery by 0.5–1%. Stop irrigation 1 month before harvest to increase sucrose content.',
    },
    tips: [
      'Use healthy, disease-free, 8–10 month old two-budded setts for planting.',
      'Trash mulching with dried leaves conserves moisture, controls weeds, and adds organic matter.',
      'Inter-cropping with legumes (Groundnut, Soybean) in early months improves income.',
      'Earthing up at 3rd and 5th months supports stalks and encourages root development.',
      'Harvest at optimal maturity (12–14 months plant crop) when sucrose content is highest.',
    ],
    fertilizerBase: { n: 200, p: 100, k: 60 },
  },

  tomato: {
    name: 'Tomato',
    emoji: '🍅',
    season: 'Year-round (3 crops)',
    soil: 'Sandy Loam, pH 6.0–7.0',
    yieldPotential: '15–25 tonnes/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Basal + 3–4 top dressings', qty: '80–100 kg/acre', icon: '🧪' },
      { name: 'DAP', stage: 'Basal at transplanting', qty: '50 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal + Fruiting stage', qty: '50–60 kg/acre', icon: '⚗️' },
      { name: 'Calcium Nitrate', stage: 'Fertigated at fruit set', qty: '25 kg/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Imidacloprid 17.8 SL', pest: 'Whitefly (TLCV vector)', method: 'Spray at 0.3 ml/L; rotate chemistries', icon: '🛡️' },
      { name: 'Spinosad 45 SC', pest: 'Fruit Borer (Helicoverpa)', method: 'Spray at 0.4 ml/L water', icon: '🌱' },
      { name: 'Mancozeb + Metalaxyl', pest: 'Early & Late Blight', method: 'Preventive spray every 7–10 days', icon: '💦' },
      { name: 'Acephate 75 SP', pest: 'Thrips & Leaf Miner', method: 'Spray on crop canopy', icon: '🐛' },
    ],
    diseases: [
      { name: 'Early Blight (Alternaria)', symptoms: 'Dark brown spots with concentric rings ("target board") on older leaves; defoliation.', prevention: 'Mancozeb spray every 7 days; remove infected leaves; crop rotation.' },
      { name: 'Late Blight (Phytophthora)', symptoms: 'Water-soaked spots rapidly turning brown-black; white mold on underside; fruit rot.', prevention: 'Metalaxyl + Mancozeb spray; avoid evening irrigation; use blight-resistant varieties.' },
      { name: 'Tomato Leaf Curl Virus', symptoms: 'Upward leaf rolling; yellowing; stunted growth; poor fruit set.', prevention: 'Control whitefly vector; use virus-resistant F1 hybrids; Reflective mulch.' },
      { name: 'Fusarium Wilt', symptoms: 'Sudden wilting; brown vascular tissue; one-sided yellowing; plant death.', prevention: 'Soil solarization; Trichoderma application; graft on resistant rootstock.' },
    ],
    water: {
      frequency: 'Daily in drip; or every 2–3 days in furrow',
      total: '450–600 mm/season',
      critical: 'Transplanting, Flowering, Fruit set, Fruit development',
      advice: 'Drip irrigation with plastic mulch increases yield by 30–40% and reduces disease. Avoid overhead irrigation which spreads blight.',
    },
    tips: [
      'Raise nursery in protrays with coco-peat for uniform, healthy transplants.',
      'Use stake/trellis support for indeterminate varieties for better air circulation and yield.',
      'Fertigation (nutrients through drip) saves 30% fertilizer and doubles yield efficiency.',
      'Spray 00:52:34 (MAP) at flower bud stage to improve fruit setting and size.',
      'Apply Boron at fruit setting stage to prevent blossom end rot and improve fruit quality.',
    ],
    fertilizerBase: { n: 80, p: 50, k: 50 },
  },

  potato: {
    name: 'Potato',
    emoji: '🥔',
    season: 'Rabi (Oct–Mar)',
    soil: 'Sandy Loam, Rich Organic Matter, pH 5.5–6.5',
    yieldPotential: '10–15 tonnes/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Basal + Earthing up (40 DAS)', qty: '100–120 kg/acre', icon: '🧪' },
      { name: 'SSP', stage: 'Basal at planting', qty: '100–120 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal + Earthing up', qty: '80–100 kg/acre', icon: '⚗️' },
      { name: 'FYM / Compost', stage: 'Incorporated before planting', qty: '4–5 tonnes/acre', icon: '🌿' },
    ],
    pesticides: [
      { name: 'Chlorothalonil 75 WP', pest: 'Early Blight', method: 'Spray at 10-day intervals', icon: '🛡️' },
      { name: 'Metalaxyl 35% + Mancozeb', pest: 'Late Blight', method: 'Preventive/curative spray', icon: '🌱' },
      { name: 'Imidacloprid', pest: 'Aphids (Virus vectors)', method: 'Spray at planting & as needed', icon: '💦' },
      { name: 'Monocrotophos', pest: 'Cutworm & Leaf Miner', method: 'Soil incorporation + spray', icon: '🐛' },
    ],
    diseases: [
      { name: 'Late Blight', symptoms: 'Water-soaked lesions rapidly turning black; white mold under leaves; tuber rot with reddish-brown internal discoloration.', prevention: 'Metalaxyl + Mancozeb; avoid irrigation at night; early harvest if severe.' },
      { name: 'Early Blight', symptoms: 'Brown circular spots with concentric rings on older leaves; defoliation under severe conditions.', prevention: 'Chlorothalonil or Mancozeb spray; remove infected haulm.' },
      { name: 'Common Scab', symptoms: 'Rough, corky, raised or sunken lesions on tuber skin; affects appearance and marketability.', prevention: 'Maintain soil pH below 5.2; avoid fresh manure; certified seed tubers.' },
      { name: 'Bacterial Soft Rot', symptoms: 'Water-soaked, foul-smelling tuber decay; oozing slime when cut.', prevention: 'Avoid injury to tubers; proper curing; avoid waterlogged fields; cool storage.' },
    ],
    water: {
      frequency: 'Every 7–10 days; 8–10 irrigations total',
      total: '400–500 mm/season',
      critical: 'Sprout emergence, Stolon initiation, Tuber initiation, Tuber bulking',
      advice: 'Tuber initiation stage (40–60 DAS) is most critical for yield. Maintain consistent moisture; irregular watering causes hollow heart and cracking.',
    },
    tips: [
      'Use certified disease-free seed tubers of appropriate size (40–60 g) for best plant stand.',
      'Cure seed pieces with Mancozeb + Carbendazim dust before planting to prevent seed piece decay.',
      'Ridge planting with wide spacing (60×25 cm) allows earthing up and proper tuber development.',
      'Complete harvest within 90–100 days for table purpose; 100–120 days for seed.',
      'Store in cool (2–4°C), dark, well-ventilated conditions to prevent greening and sprouting.',
    ],
    fertilizerBase: { n: 100, p: 100, k: 80 },
  },

  onion: {
    name: 'Onion',
    emoji: '🧅',
    season: 'Rabi (Oct–Apr) & Kharif (Jun–Dec)',
    soil: 'Sandy Loam to Loam, Well-drained, pH 6.0–7.5',
    yieldPotential: '8–12 tonnes/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Basal + 30 + 60 DAS top dressing', qty: '80–90 kg/acre', icon: '🧪' },
      { name: 'SSP', stage: 'Basal at transplanting', qty: '120 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal + Bulb development', qty: '40–50 kg/acre', icon: '⚗️' },
      { name: 'Sulphur', stage: 'Basal or fertigation', qty: '10–15 kg/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Profenofos + Cypermethrin', pest: 'Thrips', method: 'Spray in evening; rotate chemicals', icon: '🛡️' },
      { name: 'Metalaxyl + Mancozeb', pest: 'Downy Mildew', method: 'Spray at 10-day intervals', icon: '🌱' },
      { name: 'Tebuconazole 25 EC', pest: 'Purple Blotch', method: 'Foliar spray at first sign', icon: '💦' },
      { name: 'Carbendazim 50 WP', pest: 'Stemphylium Blight', method: 'Spray with sticker', icon: '🐛' },
    ],
    diseases: [
      { name: 'Purple Blotch', symptoms: 'Small, white, sunken spots turning purple-brown with yellow halo; severe leaf blight.', prevention: 'Tebuconazole or Iprodione spray; field hygiene; crop rotation.' },
      { name: 'Downy Mildew', symptoms: 'Pale green to yellow lesions with gray-purple sporulation on leaf surface; leaf collapse.', prevention: 'Metalaxyl + Mancozeb; avoid overhead irrigation; plant in well-drained fields.' },
      { name: 'Stemphylium Blight', symptoms: 'Small, yellow to light brown spots with purple border; tip dieback and defoliation.', prevention: 'Iprodione or Carbendazim + Mancozeb spray; balanced NPK nutrition.' },
      { name: 'Basal Rot (Fusarium)', symptoms: 'Yellowing and wilting; pink-red discoloration at base; root rot; storage bulb decay.', prevention: 'Trichoderma soil treatment; avoid over-irrigation; good drainage; crop rotation.' },
    ],
    water: {
      frequency: 'Every 7–10 days; 8–12 irrigations',
      total: '350–500 mm/season',
      critical: 'Transplanting, Vegetative growth, Bulb development',
      advice: 'Stop irrigation 10–15 days before harvest to improve skin color, reduce disease, and enhance storability. Drip irrigation reduces purple blotch incidence.',
    },
    tips: [
      'Raise nursery on raised beds; transplant 6–8 week old seedlings for uniform crop stand.',
      'Maintain plant spacing of 15×10 cm to ensure proper bulb development without crowding.',
      'Thrips management is critical; use yellow sticky traps (5/acre) for early detection.',
      'Apply Sulphur-based fungicide for both pest (mite) and disease (blotch) management.',
      'Harvest when 50–60% tops fall naturally; avoid delay as it reduces storability.',
    ],
    fertilizerBase: { n: 80, p: 120, k: 40 },
  },

  soybean: {
    name: 'Soybean',
    emoji: '🫘',
    season: 'Kharif (Jun–Oct)',
    soil: 'Well-drained Loam, pH 6.5–7.5',
    yieldPotential: '4–8 quintals/acre',
    fertilizers: [
      { name: 'DAP', stage: 'Basal at sowing', qty: '50–60 kg/acre', icon: '🧪' },
      { name: 'MOP', stage: 'Basal at sowing', qty: '20–25 kg/acre', icon: '🧫' },
      { name: 'Rhizobium + PSB Inoculant', stage: 'Seed treatment', qty: 'As per package', icon: '🌱' },
      { name: 'Sulphur', stage: 'Basal application', qty: '8–10 kg/acre', icon: '💊' },
    ],
    pesticides: [
      { name: 'Thiacloprid 21.7 SC', pest: 'Girdle Beetle & Whitefly', method: 'Spray at pest appearance', icon: '🛡️' },
      { name: 'Hexaconazole 5 EC', pest: 'Anthracnose & Pod Blight', method: 'Spray at pod formation', icon: '🌱' },
      { name: 'Chlorpyrifos 20 EC', pest: 'Stem Fly & Tobacco Caterpillar', method: 'Foliar spray', icon: '💦' },
      { name: 'Imazethapyr 10 SL', pest: 'Broadleaf & grass weeds', method: 'Post-emergence herbicide at 20 DAS', icon: '🌿' },
    ],
    diseases: [
      { name: 'Yellow Mosaic Virus (YMV)', symptoms: 'Yellow mosaic patches on leaves; reduced leaf size; pod deformation; significant yield loss.', prevention: 'YMV-resistant varieties; control whitefly with Imidacloprid; uproot and destroy infected plants.' },
      { name: 'Pod Blight (Colletotrichum)', symptoms: 'Dark brown lesions on pods; premature pod drop; shriveled seeds.', prevention: 'Thiram + Carbendazim seed treatment; avoid dense sowing; Hexaconazole spray.' },
      { name: 'Bacterial Pustule', symptoms: 'Small, yellowish spots with raised centers (pustules) on both leaf surfaces.', prevention: 'Copper-based bactericide; crop rotation; use resistant varieties.' },
      { name: 'Root Rot (Rhizoctonia)', symptoms: 'Reddish-brown discoloration at hypocotyl; damping off; plant wilting and death.', prevention: 'Thiram seed treatment; good drainage; avoid continuous soybean cultivation.' },
    ],
    water: {
      frequency: '3–4 supplemental irrigations if needed',
      total: '400–600 mm/season',
      critical: 'Germination, Flowering, Pod formation, Grain filling',
      advice: 'Soybean is a rainfed crop but supplemental irrigation at flowering and pod filling increases yield by 20–25%. Avoid waterlogging as it causes yellowing and root rot.',
    },
    tips: [
      'Always treat seeds with Rhizobium inoculant for efficient nitrogen fixation (saves 30–40 kg N/acre).',
      'Use narrow row spacing (30–35 cm) for better light interception and weed suppression.',
      'Monitor for girdle beetle; damage at flowering stage causes maximum yield loss.',
      'Spray 2% KNO₃ (Potassium Nitrate) at flowering + pod filling to enhance yield quality.',
      'Harvest when 95% pods turn brown/tan and moisture is below 18%; avoid shattering losses.',
    ],
    fertilizerBase: { n: 20, p: 50, k: 20 },
  },

  groundnut: {
    name: 'Groundnut',
    emoji: '🥜',
    season: 'Kharif (Jun–Oct) & Rabi (Nov–Mar)',
    soil: 'Sandy Loam, Well-drained, pH 6.0–6.5',
    yieldPotential: '6–10 quintals/acre',
    fertilizers: [
      { name: 'DAP', stage: 'Basal at sowing', qty: '50 kg/acre', icon: '🧪' },
      { name: 'MOP', stage: 'Basal at sowing', qty: '25–30 kg/acre', icon: '🧫' },
      { name: 'Gypsum (Calcium Sulphate)', stage: 'At flowering / pegging', qty: '100–150 kg/acre', icon: '💊' },
      { name: 'Rhizobium Inoculant', stage: 'Seed treatment', qty: 'As per package', icon: '🌱' },
    ],
    pesticides: [
      { name: 'Chlorpyrifos 20 EC', pest: 'White Grub & Termite', method: 'Soil drench at 4 ml/L', icon: '🛡️' },
      { name: 'Mancozeb 75 WP', pest: 'Tikka Disease (Leaf Spot)', method: 'Spray every 10–14 days', icon: '🌱' },
      { name: 'Carbendazim 50 WP', pest: 'Stem Rot & Collar Rot', method: 'Seed treatment + soil drench', icon: '💦' },
      { name: 'Dimethoate 30 EC', pest: 'Thrips & Aphids', method: 'Foliar spray at pest appearance', icon: '🐛' },
    ],
    diseases: [
      { name: 'Tikka Disease (Cercospora Leaf Spot)', symptoms: 'Circular dark brown spots with yellow halos on leaves; Early and Late leaf spot cause severe defoliation.', prevention: 'Mancozeb or Carbendazim spray every 10 days from 40 DAS; crop rotation.' },
      { name: 'Stem Rot (Sclerotium)', symptoms: 'Sudden wilting; white cottony mycelium with brown sclerotia at soil level.', prevention: 'Trichoderma + Carbendazim seed treatment; earthing up; avoid waterlogging.' },
      { name: 'Rust (Puccinia)', symptoms: 'Reddish-brown pustules on underside of leaves; premature defoliation.', prevention: 'Hexaconazole or Mancozeb spray at first pustule appearance; resistant varieties.' },
      { name: 'Aflatoxin Contamination (Aspergillus)', symptoms: 'Invisible kernel contamination with mycotoxins; yellowish-green mold on pods in storage.', prevention: 'Harvest timely; dry to <9% moisture; use biocontrol (Aflasafe); proper storage.' },
    ],
    water: {
      frequency: 'Every 10–12 days; 5–6 irrigations',
      total: '400–550 mm/season',
      critical: 'Germination, Flowering, Pegging, Pod development, Pod filling',
      advice: 'Gypsum application (at pegging) is crucial for calcium supply directly to developing pods. Moisture stress at pod filling severely reduces yield and increases aflatoxin risk.',
    },
    tips: [
      'Shell pods to obtain seeds just before sowing; do not store shelled seeds for long.',
      'Rhizobium inoculation is key; well-nodulated plants can fix all their N requirements.',
      'Apply Gypsum (100–150 kg/acre) at flowering–pegging stage for direct pod nutrition.',
      'Practice proper crop rotation (avoid continuous groundnut) to manage soil-borne diseases.',
      'Harvest when inner pod wall turns dark brown/black; dig with proper tools to minimize pod loss.',
    ],
    fertilizerBase: { n: 20, p: 50, k: 25 },
  },

  chili: {
    name: 'Chili',
    emoji: '🌶️',
    season: 'Kharif & Rabi; year-round in South',
    soil: 'Sandy Loam, pH 6.0–7.5, good drainage',
    yieldPotential: '10–15 tonnes/acre (green); 2–3 tonnes (dry)',
    fertilizers: [
      { name: 'Urea', stage: 'Basal + 3 split top dressings at 30, 60, 90 DAS', qty: '100–130 kg/acre', icon: '🧪' },
      { name: 'DAP', stage: 'Basal at transplanting', qty: '60 kg/acre', icon: '🧫' },
      { name: 'MOP', stage: 'Basal + Fruit development', qty: '50–60 kg/acre', icon: '⚗️' },
      { name: 'Calcium + Boron spray', stage: 'At flower bud stage', qty: '0.5% CaNO₃ + 0.2% Borax', icon: '💊' },
    ],
    pesticides: [
      { name: 'Fipronil 5 SC', pest: 'Thrips', method: 'Spray at 2 ml/L; avoid during flowering', icon: '🛡️' },
      { name: 'Acetamiprid 20 SP', pest: 'Mites & Aphids', method: 'Spray in morning', icon: '🌱' },
      { name: 'Copper Oxychloride 50 WP', pest: 'Anthracnose & Bacterial Wilt', method: 'Preventive spray every 10 days', icon: '💦' },
      { name: 'Spinosad 45 SC', pest: 'Fruit Borer (Spodoptera)', method: 'Spray at 0.4 ml/L water', icon: '🐛' },
    ],
    diseases: [
      { name: 'Anthracnose (Dieback)', symptoms: 'Dark sunken lesions on fruits; tip dieback on stems; severe in wet weather.', prevention: 'Copper Oxychloride + Mancozeb spray; use disease-free transplants; drip irrigation.' },
      { name: 'Chili Mosaic Virus', symptoms: 'Yellow mosaic patterns; leaf distortion; stunting; distorted fruits.', prevention: 'Control aphid/thrips vectors; reflective mulch; remove infected plants immediately.' },
      { name: 'Phytophthora Blight (Damping Off)', symptoms: 'Sudden wilting; dark brown lesion at collar; plant death; root and crown rot.', prevention: 'Metalaxyl + Mancozeb drench; raised beds; avoid waterlogging; seed treatment.' },
      { name: 'Bacterial Wilt (Ralstonia)', symptoms: 'Rapid wilting without yellowing; brown vascular discoloration; bacterial ooze.', prevention: 'Soil solarization; crop rotation; Copper bactericide; resistant varieties.' },
    ],
    water: {
      frequency: 'Every 5–7 days in summer; 10–12 days in winter',
      total: '400–700 mm/season',
      critical: 'Transplanting, Flower initiation, Fruit set, Fruit development',
      advice: 'Drip irrigation with plastic mulch increases yield by 40–60% and significantly reduces anthracnose and blight. Avoid water stress at flower set as it causes bud and flower drop.',
    },
    tips: [
      'Raise nursery in protected conditions (poly house) for healthy, uniform transplants.',
      'Use virus-resistant F1 hybrids to manage mosaic virus (TMV, CMV, PepMoV) incidence.',
      'Plastic mulch (silver/black) reduces soil splash-borne diseases, conserves moisture, and repels aphids.',
      'Spray 19:19:19 (balanced fertilizer) every 15 days during vegetative and early flowering stage.',
      'Harvest green chili when size is maximum but before color change; dry chili at full red maturity.',
    ],
    fertilizerBase: { n: 100, p: 60, k: 50 },
  },

  banana: {
    name: 'Banana',
    emoji: '🍌',
    season: 'Year-round (12–15 month crop)',
    soil: 'Deep Loam, Rich in Organic Matter, pH 6.0–7.5',
    yieldPotential: '20–35 tonnes/acre',
    fertilizers: [
      { name: 'Urea', stage: 'Split in 8–10 doses over crop cycle', qty: '260–280 kg/acre', icon: '🧪' },
      { name: 'DAP / SSP', stage: 'Basal at planting', qty: '100 kg/acre SSP', icon: '🧫' },
      { name: 'MOP', stage: 'Split doses; critical at flowering', qty: '280–320 kg/acre', icon: '⚗️' },
      { name: 'FYM / Vermicompost', stage: 'Basal incorporation', qty: '5–8 tonnes/acre', icon: '🌿' },
    ],
    pesticides: [
      { name: 'Carbofuran 3G', pest: 'Corm Weevil (Cosmopolites)', method: 'Soil application near corm at 40 g/plant', icon: '🛡️' },
      { name: 'Neem Oil 1500 ppm', pest: 'Aphids & Mites', method: 'Foliar spray at 3 ml/L', icon: '🌱' },
      { name: 'Mancozeb 75 WP', pest: 'Sigatoka (Leaf Spot)', method: 'Spray at 2.5 g/L at 14-day intervals', icon: '💦' },
      { name: 'Propiconazole 25 EC', pest: 'Black Sigatoka', method: 'Foliar spray 1 ml/L', icon: '🐛' },
    ],
    diseases: [
      { name: 'Yellow Sigatoka (Mycosphaerella)', symptoms: 'Yellow streaks on leaves turning brown-black; premature leaf death; fruit quality affected.', prevention: 'Mancozeb spray at 14-day interval; remove severely affected leaves; proper drainage.' },
      { name: 'Black Sigatoka', symptoms: 'Dark streaks rapidly expanding to black necrotic blotches; severe defoliation.', prevention: 'Propiconazole or Difenoconazole spray; resistant varieties; excellent drainage.' },
      { name: 'Panama Wilt (Fusarium Wilt)', symptoms: 'Yellowing from oldest leaves; splitting of pseudostem; brown vascular tissue; plant death.', prevention: 'Use resistant/tolerant varieties (Grand Naine, FHIA); soil solarization; no infected suckers.' },
      { name: 'Bunchy Top Virus (BBTV)', symptoms: 'Narrow, upright leaves bunching at top; dark green streaks on petioles and midrib.', prevention: 'Use BBTV-free suckers; control aphid vector; destroy infected plants immediately.' },
    ],
    water: {
      frequency: 'Drip: daily; Furrow: every 5–7 days',
      total: '1200–2200 mm/year',
      critical: 'Establishment, Shooting, Bunch development, Fruit filling',
      advice: 'Banana is water-sensitive; deficit or excess both cause yield loss. Drip irrigation saves 40–50% water and is essential for high-density planting. Mulch around plants to conserve soil moisture.',
    },
    tips: [
      'Use tissue-culture plants for disease-free planting material and uniform crop stand.',
      'High-density planting (6×6 ft; 1200 plants/acre) with drip + fertigation maximizes yield.',
      'Prop bunches with bamboo stakes to prevent toppling when bunch weight increases.',
      'Defoliate yellow and diseased leaves regularly to improve air circulation and light.',
      'Cover bunches with blue polyethylene sleeves to protect from insects, improve uniformity, and advance maturity.',
    ],
    fertilizerBase: { n: 260, p: 100, k: 280 },
  },
};

/* =============================================
   2. FAQ DATA
   ============================================= */
const FAQ_DATA = [
  {
    q: 'How often should pesticides be applied?',
    a: 'Pesticide application frequency depends on the pest population and crop growth stage. As a general rule, apply pesticides only when pest populations cross Economic Threshold Levels (ETL). For preventive fungicide sprays, a 7–14 day interval is recommended. Always follow label instructions and rotate chemical groups to prevent resistance.',
  },
  {
    q: 'When should fertilizers be used for best results?',
    a: 'Fertilizers should be applied in split doses: apply phosphorus (P) and potassium (K) basally at sowing/transplanting, while nitrogen (N) is best split into 2–3 doses. The first N dose is most critical. Timing N application with irrigation maximizes uptake and reduces losses. Use soil testing to determine precise needs.',
  },
  {
    q: 'How to prevent crop diseases effectively?',
    a: 'Disease prevention follows the IPM approach: (1) Use certified, disease-resistant seeds; (2) Treat seeds with fungicide/bioagents before sowing; (3) Practice crop rotation to break disease cycles; (4) Ensure proper plant spacing for air circulation; (5) Avoid over-irrigation especially overhead; (6) Apply preventive fungicide sprays before disease onset in susceptible crops.',
  },
  {
    q: 'What is the best irrigation method for vegetable crops?',
    a: 'Drip irrigation with plastic mulch is the gold standard for vegetable crops. It delivers water directly to the root zone, reducing water use by 40–60%, minimizing soil-borne disease spread, suppressing weeds, maintaining uniform soil moisture, and allowing fertigation (fertilizer through irrigation). Avoid overhead irrigation for disease-susceptible crops.',
  },
  {
    q: 'How can I improve soil health naturally?',
    a: 'Improve soil health by: (1) Adding organic matter through FYM, compost, or vermicompost; (2) Green manuring with legumes like Dhaincha or Sunhemp; (3) Maintaining soil pH with lime (acid soils) or gypsum; (4) Minimizing tillage to preserve soil structure; (5) Using beneficial microorganisms (Trichoderma, Rhizobium, Mycorrhiza); (6) Practicing crop rotation and cover cropping.',
  },
  {
    q: 'What is the Economic Threshold Level (ETL) for pests?',
    a: 'ETL is the pest population density at which control measures must be applied to prevent economic damage. Examples: Rice BPH: 10–15 hoppers/tiller; Cotton Bollworm: 5 eggs or 2 larvae/plant; Whitefly: 6–8 adults/leaf. Only spray when pest populations cross ETL — this saves costs, reduces environmental impact, and prevents resistance buildup.',
  },
  {
    q: 'How should I store harvested produce to minimize losses?',
    a: 'Post-harvest losses can reach 20–40%. Best practices: (1) Harvest at correct maturity; (2) Handle gently to avoid bruising; (3) Sort and grade produce; (4) Store at recommended temperature and humidity (e.g., potato at 2–4°C, 90–95% RH); (5) Use cold storage for perishables; (6) Ensure good ventilation in storage; (7) Treat with appropriate post-harvest fungicides where needed.',
  },
  {
    q: 'What are the benefits of crop rotation?',
    a: 'Crop rotation provides multiple benefits: (1) Breaks pest and disease cycles by removing host plants; (2) Improves soil fertility — legumes fix atmospheric nitrogen; (3) Reduces weed pressure as different crops compete differently; (4) Improves soil structure with varying root depths; (5) Reduces chemical input costs over time; (6) Spreads economic risk across different crop prices.',
  },
];

/* =============================================
   3. MOCK WEATHER DATA
   ============================================= */
const WEATHER_SCENARIOS = [
  { city: 'Punjab Region', icon: '☀️', condition: 'Clear & Sunny', temp: 34, humidity: 45, rain: 5, wind: 12, feels: 37, advice: '☀️ Good conditions for field spraying. Avoid midday application — spray early morning or evening.' },
  { city: 'Maharashtra Region', icon: '⛅', condition: 'Partly Cloudy', temp: 28, humidity: 72, rain: 30, wind: 18, feels: 31, advice: '⛅ Moderate humidity. Monitor for fungal disease development. Avoid fungicide spray before expected rain.' },
  { city: 'Andhra Pradesh', icon: '🌧️', condition: 'Light Rain', temp: 24, humidity: 88, rain: 75, wind: 22, feels: 25, advice: '🌧️ High disease risk today! Delay pesticide application. Ensure proper field drainage to prevent waterlogging.' },
  { city: 'Gujarat Region', icon: '🌤️', condition: 'Mostly Sunny', temp: 38, humidity: 30, rain: 2, wind: 20, feels: 41, advice: '🌡️ Hot & dry conditions. Increase irrigation frequency. Crops may show heat stress — spray water in evening.' },
  { city: 'Rajasthan Zone', icon: '🌬️', condition: 'Windy & Dry', temp: 36, humidity: 22, rain: 0, wind: 35, feels: 40, advice: '🌬️ High wind speed — avoid any spray operations. Wind speeds above 15 km/h cause spray drift and waste.' },
];

/* =============================================
   4. GLOBAL STATE
   ============================================= */
let selectedCrop = null;
let currentWeatherIndex = 0;

/* =============================================
   5. UTILITY FUNCTIONS
   ============================================= */
/**
 * Show a temporary toast notification
 * @param {string} msg - Message to display
 * @param {number} duration - Duration in ms
 */
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/**
 * Animate elements into view using IntersectionObserver
 */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.observe-animate').forEach(el => observer.observe(el));
}

/**
 * Get crop keys array
 * @returns {string[]}
 */
function getCropKeys() {
  return Object.keys(CROP_DB);
}

/* =============================================
   6. NAVBAR
   ============================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const allNavLinks = navLinks.querySelectorAll('.nav-link');

  // Scroll detection
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll-to-top button
    const scrollTop = document.getElementById('scroll-top');
    if (window.scrollY > 400) scrollTop.classList.add('visible');
    else scrollTop.classList.remove('visible');

    // Active nav link highlight
    updateActiveNavLink();
  });

  // Hamburger
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close menu on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll-to-top button
  document.getElementById('scroll-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Update active nav link based on scroll position
 */
function updateActiveNavLink() {
  const sections = ['home', 'crops', 'recommendations', 'calculator', 'compare', 'disease-search', 'faq', 'contact'];
  const navIds = ['nav-home', 'nav-crops', 'nav-recommendations', 'nav-calculator', 'nav-compare', 'nav-disease', 'nav-faq', 'nav-contact'];
  let current = 'home';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) {
      current = id;
    }
  });

  navIds.forEach((navId, i) => {
    const navEl = document.getElementById(navId);
    if (navEl) {
      navEl.classList.toggle('active', sections[i] === current);
    }
  });
}

/* =============================================
   7. WEATHER WIDGET
   ============================================= */
function initWeather() {
  loadWeather();
  // Rotate weather scenario every 8 seconds (demo)
  setInterval(() => {
    currentWeatherIndex = (currentWeatherIndex + 1) % WEATHER_SCENARIOS.length;
    loadWeather();
  }, 8000);
}

function loadWeather() {
  const w = WEATHER_SCENARIOS[currentWeatherIndex];
  document.getElementById('weather-city').textContent = w.city;
  document.getElementById('weather-condition').textContent = w.condition;
  document.getElementById('weather-temp').textContent = `${w.temp}°C`;
  document.getElementById('weather-icon').textContent = w.icon;
  document.getElementById('weather-humidity').textContent = `${w.humidity}%`;
  document.getElementById('weather-rain').textContent = `${w.rain}%`;
  document.getElementById('weather-wind').textContent = `${w.wind} km/h`;
  document.getElementById('weather-feels').textContent = `${w.feels}°C`;
  document.getElementById('weather-advice').textContent = w.advice;
}

/* =============================================
   8. CROP GRID
   ============================================= */
function initCropGrid() {
  const grid = document.getElementById('crop-grid');
  const searchInput = document.getElementById('crop-search');
  const clearBtn = document.getElementById('clear-search');

  // Build crop cards
  getCropKeys().forEach((key, idx) => {
    const crop = CROP_DB[key];
    const card = document.createElement('div');
    card.className = 'crop-card observe-animate';
    card.style.animationDelay = `${idx * 0.05}s`;
    card.setAttribute('role', 'option');
    card.setAttribute('aria-label', crop.name);
    card.dataset.crop = key;
    card.innerHTML = `
      <span class="crop-emoji">${crop.emoji}</span>
      <div class="crop-name">${crop.name}</div>
      <div class="crop-season">${crop.season.split('(')[0].trim()}</div>
    `;
    card.addEventListener('click', () => selectCrop(key, card));
    grid.appendChild(card);
  });

  // Populate dropdowns
  populateDropdowns();

  // Search
  searchInput.addEventListener('input', () => {
    const val = searchInput.value.trim().toLowerCase();
    clearBtn.classList.toggle('visible', val.length > 0);
    filterCrops(val);
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.classList.remove('visible');
    filterCrops('');
    searchInput.focus();
  });
}

/**
 * Filter crop cards based on search query
 * @param {string} query
 */
function filterCrops(query) {
  const cards = document.querySelectorAll('.crop-card');
  let found = 0;

  cards.forEach(card => {
    const crop = CROP_DB[card.dataset.crop];
    const match = !query ||
      crop.name.toLowerCase().includes(query) ||
      crop.season.toLowerCase().includes(query) ||
      crop.soil.toLowerCase().includes(query);
    card.classList.toggle('hidden-card', !match);
    if (match) found++;
  });

  // No results message
  const existing = document.querySelector('.no-results-msg');
  if (existing) existing.remove();
  if (found === 0) {
    const msg = document.createElement('div');
    msg.className = 'no-results-msg';
    msg.textContent = `No crops found for "${query}". Try another name.`;
    document.getElementById('crop-grid').appendChild(msg);
  }
}

/**
 * Select a crop and load recommendations
 * @param {string} cropKey
 * @param {HTMLElement} card
 */
function selectCrop(cropKey, card) {
  // Deselect previous
  document.querySelectorAll('.crop-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');

  selectedCrop = cropKey;
  loadRecommendations(cropKey);
  showToast(`✅ ${CROP_DB[cropKey].name} selected! Scroll down for recommendations.`);

  // Scroll to recommendations
  setTimeout(() => {
    document.getElementById('recommendations').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 400);
}

/* =============================================
   9. POPULATE DROPDOWNS (calculator, compare, contact)
   ============================================= */
function populateDropdowns() {
  const dropdownIds = ['calc-crop', 'compare-crop1', 'compare-crop2', 'cf-crop'];

  dropdownIds.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    getCropKeys().forEach(key => {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = `${CROP_DB[key].emoji} ${CROP_DB[key].name}`;
      sel.appendChild(opt);
    });
  });
}

/* =============================================
   10. RECOMMENDATIONS
   ============================================= */
function loadRecommendations(cropKey) {
  const crop = CROP_DB[cropKey];
  const placeholder = document.getElementById('no-crop-placeholder');
  const content = document.getElementById('recommendation-content');

  placeholder.style.display = 'none';
  content.style.display = 'block';

  // Crop Info Banner
  document.getElementById('crop-info-banner').innerHTML = `
    <span class="cib-emoji">${crop.emoji}</span>
    <div class="cib-info">
      <h2>${crop.name}</h2>
      <div class="cib-tags">
        <span class="cib-tag">📅 ${crop.season}</span>
        <span class="cib-tag">🌱 ${crop.soil}</span>
        <span class="cib-tag">📦 ${crop.yieldPotential}</span>
      </div>
    </div>
  `;

  // Load all tab content
  loadFertilizerTab(crop);
  loadPesticideTab(crop);
  loadDiseaseTab(crop);
  loadWaterTab(crop);
  loadTipsTab(crop);

  // Reset tabs to first
  switchTab('fertilizer');
}

/**
 * Render fertilizer recommendation cards
 */
function loadFertilizerTab(crop) {
  const container = document.getElementById('tab-content-fertilizer');
  container.innerHTML = `
    <div class="rec-grid">
      ${crop.fertilizers.map((f, i) => `
        <div class="rec-card observe-animate" style="animation-delay:${i * 0.07}s">
          <div class="rec-card-icon">${f.icon}</div>
          <h4>${f.name}</h4>
          <div class="rec-meta">
            <div class="rec-meta-row">
              <span class="rec-meta-key">Stage:</span>
              <span class="rec-meta-val">${f.stage}</span>
            </div>
            <div class="rec-meta-row">
              <span class="rec-meta-key">Quantity:</span>
              <span class="rec-meta-val">${f.qty}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  initScrollAnimations();
}

/**
 * Render pesticide recommendation cards
 */
function loadPesticideTab(crop) {
  const container = document.getElementById('tab-content-pesticide');
  container.innerHTML = `
    <div class="rec-grid">
      ${crop.pesticides.map((p, i) => `
        <div class="rec-card observe-animate" style="animation-delay:${i * 0.07}s">
          <div class="rec-card-icon">${p.icon}</div>
          <h4>${p.name}</h4>
          <div class="rec-meta">
            <div class="rec-meta-row">
              <span class="rec-meta-key">Target Pest:</span>
              <span class="rec-meta-val">${p.pest}</span>
            </div>
            <div class="rec-meta-row">
              <span class="rec-meta-key">Application:</span>
              <span class="rec-meta-val">${p.method}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  initScrollAnimations();
}

/**
 * Render disease cards
 */
function loadDiseaseTab(crop) {
  const container = document.getElementById('tab-content-disease');
  container.innerHTML = `
    <div class="rec-grid">
      ${crop.diseases.map((d, i) => `
        <div class="rec-card observe-animate" style="animation-delay:${i * 0.07}s">
          <div class="rec-card-icon">🦠</div>
          <h4>${d.name}</h4>
          <div class="rec-meta">
            <div class="rec-meta-row">
              <span class="rec-meta-key">Symptoms:</span>
              <span class="rec-meta-val">${d.symptoms}</span>
            </div>
            <div class="rec-meta-row">
              <span class="rec-meta-key">Prevention:</span>
              <span class="rec-meta-val">${d.prevention}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  initScrollAnimations();
}

/**
 * Render water requirements
 */
function loadWaterTab(crop) {
  const container = document.getElementById('tab-content-water');
  const w = crop.water;
  container.innerHTML = `
    <div class="water-card observe-animate">
      <div class="water-icon">💧</div>
      <h3 style="font-family:var(--font-display);font-size:1.4rem;font-weight:800;color:var(--green-100);margin-bottom:8px;">Water Requirements for ${crop.name}</h3>
      <p style="color:var(--green-300);font-size:0.9rem;">${w.advice}</p>
      <div class="water-stats">
        <div class="water-stat-box">
          <div class="wsb-label">Frequency</div>
          <div class="wsb-val" style="font-size:1rem;">${w.frequency}</div>
        </div>
        <div class="water-stat-box">
          <div class="wsb-label">Total Water</div>
          <div class="wsb-val">${w.total}</div>
        </div>
        <div class="water-stat-box">
          <div class="wsb-label">Critical Stages</div>
          <div class="wsb-val" style="font-size:0.85rem;">${w.critical}</div>
        </div>
      </div>
    </div>
  `;
  initScrollAnimations();
}

/**
 * Render farming tips
 */
function loadTipsTab(crop) {
  const container = document.getElementById('tab-content-tips');
  container.innerHTML = `
    <div class="tips-list">
      ${crop.tips.map((tip, i) => `
        <div class="tip-item observe-animate" style="animation-delay:${i * 0.08}s">
          <div class="tip-num">${i + 1}</div>
          <div class="tip-text">${tip}</div>
        </div>
      `).join('')}
    </div>
  `;
  initScrollAnimations();
}

/**
 * Switch recommendation tab
 * @param {string} tabName
 */
function switchTab(tabName) {
  const tabs = document.querySelectorAll('.rec-tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabName);
    t.setAttribute('aria-selected', t.dataset.tab === tabName ? 'true' : 'false');
  });

  contents.forEach(c => {
    c.classList.toggle('hidden', c.id !== `tab-content-${tabName}`);
  });
}

function initTabs() {
  document.querySelectorAll('.rec-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
}

/* =============================================
   11. FERTILIZER CALCULATOR
   ============================================= */
function initCalculator() {
  document.getElementById('calc-btn').addEventListener('click', calculateFertilizer);
}

function calculateFertilizer() {
  const cropKey = document.getElementById('calc-crop').value;
  const area = parseFloat(document.getElementById('calc-area').value);

  if (!cropKey) { showToast('⚠️ Please select a crop first!'); return; }
  if (!area || area <= 0) { showToast('⚠️ Please enter a valid farm area!'); return; }

  const crop = CROP_DB[cropKey];
  const base = crop.fertilizerBase;

  const n = (base.n * area).toFixed(1);
  const p = (base.p * area).toFixed(1);
  const k = (base.k * area).toFixed(1);
  const urea = ((base.n * area) / 0.46).toFixed(1);   // Urea is 46% N
  const dap  = ((base.p * area) / 0.46).toFixed(1);    // DAP is 46% P₂O₅
  const mop  = ((base.k * area) / 0.60).toFixed(1);    // MOP is 60% K₂O

  const resultDiv = document.getElementById('calc-result');
  const contentDiv = document.getElementById('calc-result-content');

  contentDiv.innerHTML = `
    <div class="calc-result-grid">
      <div class="calc-result-item">
        <div class="cri-label">Total Nitrogen (N)</div>
        <div class="cri-val">${n}</div>
        <div class="cri-unit">kg required</div>
      </div>
      <div class="calc-result-item">
        <div class="cri-label">Total Phosphorus (P₂O₅)</div>
        <div class="cri-val">${p}</div>
        <div class="cri-unit">kg required</div>
      </div>
      <div class="calc-result-item">
        <div class="cri-label">Total Potash (K₂O)</div>
        <div class="cri-val">${k}</div>
        <div class="cri-unit">kg required</div>
      </div>
      <div class="calc-result-item">
        <div class="cri-label">Urea Bags (50 kg)</div>
        <div class="cri-val">${Math.ceil(urea / 50)}</div>
        <div class="cri-unit">${urea} kg total</div>
      </div>
      <div class="calc-result-item">
        <div class="cri-label">DAP Bags (50 kg)</div>
        <div class="cri-val">${Math.ceil(dap / 50)}</div>
        <div class="cri-unit">${dap} kg total</div>
      </div>
      <div class="calc-result-item">
        <div class="cri-label">MOP Bags (50 kg)</div>
        <div class="cri-val">${Math.ceil(mop / 50)}</div>
        <div class="cri-unit">${mop} kg total</div>
      </div>
    </div>
    <p style="font-size:0.9rem;color:var(--green-700);font-weight:600;margin-bottom:12px;">
      📐 Based on <strong>${area} acres</strong> of <strong>${crop.emoji} ${crop.name}</strong>
    </p>
  `;

  resultDiv.style.display = 'block';
  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showToast(`✅ Calculated for ${area} acres of ${crop.name}`);
}

/* =============================================
   12. DISEASE SEARCH TOOL
   ============================================= */
function initDiseaseSearch() {
  const input = document.getElementById('disease-search-input');
  let debounceTimer;

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchDiseases(input.value.trim());
    }, 250);
  });
}

/**
 * Search diseases across all crops
 * @param {string} query
 */
function searchDiseases(query) {
  const resultsDiv = document.getElementById('disease-results');

  if (!query) {
    resultsDiv.innerHTML = `
      <div class="disease-prompt">
        <span>🦠</span>
        <p>Type a disease name to search across all crops</p>
      </div>
    `;
    return;
  }

  const matches = [];
  const lq = query.toLowerCase();

  getCropKeys().forEach(key => {
    const crop = CROP_DB[key];
    crop.diseases.forEach(disease => {
      if (
        disease.name.toLowerCase().includes(lq) ||
        disease.symptoms.toLowerCase().includes(lq) ||
        disease.prevention.toLowerCase().includes(lq)
      ) {
        matches.push({ crop, disease });
      }
    });
  });

  if (matches.length === 0) {
    resultsDiv.innerHTML = `<div class="no-disease-msg">🔍 No diseases found for "<strong>${escapeHTML(query)}</strong>". Try keywords like "blight", "rust", or "wilt".</div>`;
    return;
  }

  resultsDiv.innerHTML = matches.map(({ crop, disease }) => `
    <div class="disease-card">
      <div class="dc-header">
        <span class="dc-name">${disease.name}</span>
        <span class="dc-crop-badge">${crop.emoji} ${crop.name}</span>
      </div>
      <div class="dc-sections">
        <div>
          <div class="dc-section-title symptoms">⚠️ Symptoms</div>
          <div class="dc-text">${disease.symptoms}</div>
        </div>
        <div>
          <div class="dc-section-title prevention">✅ Prevention</div>
          <div class="dc-text">${disease.prevention}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * Escape HTML to prevent XSS
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* =============================================
   13. CROP COMPARISON TOOL
   ============================================= */
function initComparison() {
  document.getElementById('compare-btn').addEventListener('click', runComparison);
}

function runComparison() {
  const key1 = document.getElementById('compare-crop1').value;
  const key2 = document.getElementById('compare-crop2').value;

  if (!key1 || !key2) { showToast('⚠️ Please select both crops to compare!'); return; }
  if (key1 === key2) { showToast('⚠️ Please select two different crops!'); return; }

  const c1 = CROP_DB[key1];
  const c2 = CROP_DB[key2];

  const rows = [
    ['🌿 Crop Name', c1.name, c2.name],
    ['📅 Growing Season', c1.season, c2.season],
    ['🌱 Soil Type', c1.soil, c2.soil],
    ['📦 Yield Potential', c1.yieldPotential, c2.yieldPotential],
    ['🧪 Key Fertilizer (N)', `${c1.fertilizerBase.n} kg/acre`, `${c2.fertilizerBase.n} kg/acre`],
    ['🧫 Phosphorus (P)', `${c1.fertilizerBase.p} kg/acre`, `${c2.fertilizerBase.p} kg/acre`],
    ['⚗️ Potash (K)', `${c1.fertilizerBase.k} kg/acre`, `${c2.fertilizerBase.k} kg/acre`],
    ['💊 Top Fertilizer', c1.fertilizers[0].name, c2.fertilizers[0].name],
    ['🛡️ Key Pesticide', c1.pesticides[0].name, c2.pesticides[0].name],
    ['🎯 Target Pest', c1.pesticides[0].pest, c2.pesticides[0].pest],
    ['💧 Water (Season)', c1.water.total, c2.water.total],
    ['🚿 Irrigation Freq', c1.water.frequency, c2.water.frequency],
    ['🦠 Main Disease', c1.diseases[0].name, c2.diseases[0].name],
    ['💡 Top Tip', c1.tips[0], c2.tips[0]],
  ];

  const result = document.getElementById('compare-result');
  const content = document.getElementById('compare-table-content');

  content.innerHTML = `
    <table class="compare-table" role="table" aria-label="Crop Comparison: ${c1.name} vs ${c2.name}">
      <thead>
        <tr>
          <th>Parameter</th>
          <th>${c1.emoji} ${c1.name}</th>
          <th>${c2.emoji} ${c2.name}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(([param, v1, v2]) => `
          <tr>
            <td>${param}</td>
            <td>${v1}</td>
            <td>${v2}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  result.style.display = 'block';
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`📊 Comparing ${c1.name} vs ${c2.name}`);
}

/* =============================================
   14. FAQ ACCORDION
   ============================================= */
function initFAQ() {
  const faqList = document.getElementById('faq-list');

  FAQ_DATA.forEach((item, i) => {
    const faqItem = document.createElement('div');
    faqItem.className = 'faq-item observe-animate';
    faqItem.setAttribute('role', 'listitem');
    faqItem.style.animationDelay = `${i * 0.06}s`;
    faqItem.innerHTML = `
      <div class="faq-question" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </div>
      <div class="faq-answer" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
        ${item.a}
      </div>
    `;

    faqItem.querySelector('.faq-question').addEventListener('click', () => {
      const isOpen = faqItem.classList.toggle('open');
      faqItem.querySelector('.faq-question').setAttribute('aria-expanded', isOpen.toString());
    });

    faqList.appendChild(faqItem);
  });
}

/* =============================================
   15. CONTACT FORM
   ============================================= */
function initContactForm() {
  document.getElementById('contact-form').addEventListener('submit', handleContactSubmit);
}

function handleContactSubmit(e) {
  e.preventDefault();

  // Clear previous errors
  ['name', 'phone', 'crop', 'message'].forEach(f => {
    document.getElementById(`err-${f}`).textContent = '';
  });

  const name = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const crop = document.getElementById('cf-crop').value;
  const message = document.getElementById('cf-message').value.trim();

  let valid = true;

  if (!name || name.length < 3) {
    document.getElementById('err-name').textContent = 'Please enter your full name (at least 3 characters).';
    valid = false;
  }
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById('err-phone').textContent = 'Please enter a valid 10-digit mobile number.';
    valid = false;
  }
  if (!crop) {
    document.getElementById('err-crop').textContent = 'Please select a crop of interest.';
    valid = false;
  }
  if (!message || message.length < 20) {
    document.getElementById('err-message').textContent = 'Please enter a message (at least 20 characters).';
    valid = false;
  }

  if (!valid) return;

  // Show success
  const btn = document.getElementById('cf-submit');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Sending...';

  setTimeout(() => {
    document.getElementById('contact-form').reset();
    document.getElementById('form-success').style.display = 'block';
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Send Message';
    showToast('✅ Message sent successfully!');
    setTimeout(() => {
      document.getElementById('form-success').style.display = 'none';
    }, 6000);
  }, 1200);
}

/* =============================================
   16. BUTTON RIPPLE EFFECT
   ============================================= */
function initRippleEffects() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;
        border-radius:50%;
        background:rgba(255,255,255,0.4);
        width:60px;height:60px;
        left:${e.clientX - rect.left - 30}px;
        top:${e.clientY - rect.top - 30}px;
        pointer-events:none;
        transform:scale(0);
        animation:ripple 0.5s linear;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* =============================================
   17. INITIALIZE APP
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initWeather();
  initCropGrid();
  initTabs();
  initCalculator();
  initDiseaseSearch();
  initComparison();
  initFAQ();
  initContactForm();
  initScrollAnimations();
  initRippleEffects();

  // Kick off observe animations for initial visible elements
  setTimeout(initScrollAnimations, 200);

  console.log('🌾 Smart Crop Care Advisor Initialized Successfully!');
  console.log(`📊 Crops loaded: ${getCropKeys().length}`);
  console.log(`❓ FAQs loaded: ${FAQ_DATA.length}`);
});
