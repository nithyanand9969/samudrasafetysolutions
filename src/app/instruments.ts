export const categories = ['Gas Detectors', 'UTI', 'Gas Canisters'];

export const instruments = [
  { name: 'Honeywell Sensepoint XCD', detail: 'Fixed gas detector', type: 'Fixed', image: 'images/catalog/product-1.jpeg' },
  { name: 'Honeywell Series 3000', detail: 'MKII & MKIII', type: 'Fixed', image: 'images/catalog/product-2.jpeg' },
  { name: 'Honeywell Searchpoint Optima Plus', detail: 'Point infrared gas detector', type: 'Fixed', image: 'images/catalog/product-3.jpeg' },
  { name: 'Honeywell Sensepoint XCD RTD', detail: 'Fixed gas detector', type: 'Fixed', image: 'images/catalog/product-4.jpeg' },
  { name: 'Honeywell RAEGuard 3', detail: 'Fixed gas detector', type: 'Fixed', image: 'images/catalog/product-5.jpeg' },
  { name: 'Honeywell RAEGuard 2 PID', detail: 'Fixed gas detector', type: 'Fixed', image: 'images/catalog/product-6.jpeg' },
  { name: 'Honeywell Searchline Excel', detail: 'Open path infrared gas detector', type: 'Fixed', image: 'images/catalog/product-7.jpeg' },
  { name: 'Honeywell SP1102', detail: 'SP-1102 fixed gas detector', type: 'Fixed', image: 'images/catalog/product-9.jpeg' },
  { name: 'Honeywell BW Solo', detail: 'Model BWS', type: 'Portable', image: 'images/catalog/product-10.jpeg' },
  { name: 'Honeywell Max XT II', detail: 'Model XT-XWHM-Y-EU', type: 'Portable', image: 'images/catalog/product-11.jpeg' },
  { name: 'Honeywell BW MicroClip', detail: 'Portable 4-gas detector', type: 'Portable', image: 'images/catalog/product-12.jpeg' },
  { name: 'Honeywell BW Flex', detail: 'BW Flex / MCXL', type: 'Portable', image: 'images/catalog/product-13.jpeg' },
  { name: 'Riken Keiki GX-3R', detail: 'GX-3R', type: 'Portable', image: 'images/catalog/product-14.jpeg' },
  { name: 'Riken Keiki GX-3R Pro', detail: 'GX-3R Pro', type: 'Portable', image: 'images/catalog/product-15.jpeg' },
  { name: 'Honeywell O₂ Sensor Series', detail: 'High-accuracy oxygen sensor', type: 'Sensor', image: 'images/catalog/product-17.jpeg' },
  { name: 'Replacement oxygen sensors', detail: 'Oxygen sensor cartridges. Include the part number on your existing sensor when requesting a quote.', type: 'Sensor', image: 'images/catalog/gallery-10.jpeg' },
  { name: 'UTI gauges', detail: 'For ullage, temperature and interface measurements. Include the tank connection and tape length in your enquiry.', type: 'UTI', image: 'images/catalog/gallery-13.jpeg' },
  { name: 'MMC UTI Sensor Head', detail: 'Sensor head for MMC ullage, temperature and interface gauges.', type: 'UTI', image: 'images/catalog/uti-1.jpeg' },
  { name: 'GTEX Tape', detail: 'Measuring tape for GTEX UTI gauges.', type: 'UTI', image: 'images/catalog/uti-2.jpeg' },
  { name: 'MMC UTI Complete Set', detail: 'Complete MMC tank gauging kit for ullage, temperature and interface measurements.', type: 'UTI', image: 'images/catalog/uti-4.jpeg' },
  { name: 'Tanktech Tape', detail: 'Tanktech measuring tape for UTI equipment.', type: 'UTI', image: 'images/catalog/uti-5.jpeg' },
  { name: 'MK3 Tape', detail: 'Measuring tape for MK3 UTI gauges.', type: 'UTI', image: 'images/catalog/uti-6.jpeg' },
  { name: 'GTEX Complete Set', detail: 'Complete GTEX UTI tank measurement kit.', type: 'UTI', image: 'images/catalog/product-19.jpeg' },
  { name: 'Gas canisters for calibration', detail: 'For calibration enquiries, include the gas mixture, concentration, cylinder size and quantity.', type: 'Gas Canisters', image: 'images/catalog/gas-canister-1.jpeg' },
  { name: 'Double Stage Regulator', detail: 'Two-stage pressure regulator for calibration gas cylinders. Include the cylinder valve type in your enquiry.', type: 'Gas Canisters', image: 'images/catalog/gas-canister-2.jpeg' },
  { name: 'Fixed Flow Regulator', detail: 'Calibration gas regulator with a preset flow rate. Specify the required flow and cylinder connection.', type: 'Gas Canisters', image: 'images/catalog/gas-canister-3.jpeg' },
] as const;

export const equipment = [
    {
      "name": "Lifeboats & Launching Appliances",
      "image": "images/LifeBoat and its launching applainces.jpg",
      "description": "We support lifeboats and the launching gear used to lower them from the vessel. We also handle rescue boat enquiries.",
      "items": [
        "Cargo and tanker lifeboats",
        "Launching appliances",
        "Rigid, inflatable and fast rescue boats"
      ]
    },
    {
      "name": "Liferafts",
      "image": "images/Life Rafts.jpg",
      "description": "Inflatable liferafts provide sheltered flotation for crew after evacuation. Tell us the required capacity and launch arrangement.",
      "items": [
        "Throw-overboard liferafts",
        "Davit-launched liferafts"
      ]
    },
    {
      "name": "Fire-Fighting Appliances",
      "image": "images/Fire Fighting Applainces.jpg",
      "description": "We supply and service portable extinguishers for onboard fire stations. Include the extinguisher type and cylinder capacity in your enquiry.",
      "items": [
        "Dry chemical powder extinguishers",
        "Carbon dioxide extinguishers"
      ]
    },
    {
      "name": "Fire-Fighting Foam",
      "image": "images/Fire fighting foam.jpg",
      "description": "For marine foam concentrate enquiries, share the system model, required concentration and quantity so we can check compatibility.",
      "items": [
        "PFOS-free fire-fighting foam"
      ]
    },
    {
      "name": "Breathing & Escape Equipment",
      "image": "images/Breathing and escape.webp",
      "description": "We support breathing apparatus for firefighting teams and emergency escape devices for crew.",
      "items": [
        "Self-contained breathing apparatus (SCBA)",
        "Emergency escape breathing devices (EEBD)"
      ]
    },
    {
      "name": "Personal Safety Equipment",
      "image": "images/Personal Safety equipment.jpg",
      "description": "Our range covers personal flotation, recovery and signalling equipment for crew and passengers.",
      "items": [
        "Life jackets and lights",
        "Lifebuoys and immersion suits",
        "Pyrotechnic signals"
      ]
    },
    {
      "name": "Ladders & Gangways",
      "image": "images/Ladders and Gangways.png",
      "description": "We help match boarding equipment to the vessel and its access points. Include the required length and mounting details.",
      "items": [
        "Marine ladders",
        "Gangways"
      ]
    }
  ];
