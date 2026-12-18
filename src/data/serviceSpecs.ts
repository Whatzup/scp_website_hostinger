export interface ServiceDetailSpec {
  id: string;
  title: string;
  badge: string;
  brief: string;
  machinery: string;
  materials: string;
  standards: string;
  warranty: string;
  timeline: string;
  capacityRange: string;
  heatLoadFormula: string;
  copperPipeThickness: string;
  ductSteelGauge: string;
  ncrDeployments: string[];
  challengesSolved: string;
  highlightProject: string;
}

export const SERVICE_SPECS: Record<string, ServiceDetailSpec> = {
  'vrv-installation': {
    id: 'vrv-installation',
    title: 'Daikin VRV V-Series & Multi-Zone Systems',
    badge: 'Variable Refrigerant Volume',
    brief: 'High-efficiency modular climate grids delivering independent temperature maintenance to over 64 indoor terminals simultaneously.',
    machinery: 'Daikin VRV X & H-Series Variable Speed scroll compressors with high-density inverter drive control loops.',
    materials: 'Deoxidized High-Phosphorus (D-HP) seamless copper tubes (99.9% pure) insulated with nitrile foam rubber.',
    standards: 'ISHRAE Standard 12:2020 & ASHRAE Standard 15 compliance. Nitrogen holding pressure hold confirmed at 450 PSI (31 Bar) for 48 hours.',
    warranty: '5-Year official registrable Daikin OEM compressor replacement backup + 1-Year comprehensive rigging warranty.',
    timeline: '30 to 45 Days (including architectural integration, piping, pressure test, and fine vacuum operations).',
    capacityRange: '8 HP to 120 HP per modular condenser setup.',
    heatLoadFormula: 'Q = MCFM × 1.08 × ΔT (Fahrenheit conversion index matched for multi-stage zoning)',
    copperPipeThickness: '0.8mm to 1.2mm nominal gauge verified via micro-calipers.',
    ductSteelGauge: 'Non-applicable (Direct refrigerant expander terminal grid)',
    ncrDeployments: [
      'DLF Horizon Hub A (45 VRF nodes, Gurugram)',
      'Okhla Tech Offices Phase II (80 TR, Delhi)',
      'Faridabad Platinum Villas Blocks (120 HP total grid)',
    ],
    challengesSolved: 'Independent temperature control in offices with heavily varying glass solar heat gains. Successfully cut electricity bills by 35% compared to constant-speed reciprocating systems.',
    highlightProject: 'Horizon Corporate Suites Block C (280 HP Daikin VRV, 35 Days Execution)',
  },
  'ducting-services': {
    id: 'ducting-services',
    title: 'Galvanized Duct Fabrication & Air Distribution',
    badge: 'Galvanized Sheet Metal Layouts',
    brief: 'Computerized-drafted sheet metal air-distribution layouts designed with minimum friction loss and zero condensation dripping risk.',
    machinery: 'Universal high-efficiency silent Centrifugal double-inlet blowers paired with noise attenuator chambers.',
    materials: 'Lock-forming Quality (LFQ) galvanized sheet steel (Zinc coating 120g/sqm) coated with 12mm thick Class O Nitrile Rubber Insulation.',
    standards: 'SMACNA (Sheet Metal and Air Conditioning Contractors National Association) thickness classes & ISHRAE Duct Standards.',
    warranty: '2-Year complete leakage support + lifetime structural integrity warranty on hangers and drop rods.',
    timeline: '25 to 40 Days (including site CAD mapping, rigging fabrication, mounting, insulation layout, and CFD airflow checks).',
    capacityRange: '1,500 CFM to 45,000 CFM static pressure designs.',
    heatLoadFormula: 'Hanger Spacing = L_spacing ≤ 2.4 meters (per SMACNA hanging and rigging code)',
    copperPipeThickness: 'Non-applicable (Air distribution layout)',
    ductSteelGauge: '24 Gauge (for ducts ≤ 750mm width) and 22 Gauge (for wider ducts) hot-dip galvanized.',
    ncrDeployments: [
      'Sonipat Logistics Mega Terminal (35,000 CFM delivery)',
      'Connaught Place Gourmet Hub (Galvanized Rectangular, Delhi)',
      'Noida Sector 63 Apparel House (Positive air supply ducting)',
    ],
    challengesSolved: 'Preventing sweat condensation dripping in high-humidity open cafes. Designed with double insulation barriers and vapor-tight foil joint sealing.',
    highlightProject: 'National Cold Chain Logistics Hub (45,000 CFM insulated duct network, 30 Days)',
  },
  'chiller-installation': {
    id: 'chiller-installation',
    title: 'Central Scroll & Screw Chilled Water Plants',
    badge: 'Heavy Centralized Chillers',
    brief: 'Massive thermal regulators engineered for multi-acre corporate hubs, mega healthcare centers, and industrial manufacturing plants.',
    machinery: 'Voltas Heavy-Duty water-cooled or air-cooled Screw Chiller assemblies with stepless capacity controls.',
    materials: 'Carbon steel delivery pipe racks, brass-fitted condenser tubes, heavy-gauge steel frame vibration dampers.',
    standards: 'AHRI certified performance metrics, ASME Section VIII compliance, and ASHRAE Guideline 22 validation.',
    warranty: '2-Year mechanical core assembly backup + guaranteed SLA quarterly chiller chemical washing loops.',
    timeline: '60 to 90 Days (including heavy chiller rigging, foundation casting, chilled water loop piping, pump alignment, and testing).',
    capacityRange: '100 TR to 1500 TR massive centralized grids.',
    heatLoadFormula: 'Chilled Water GPM = (Tons of Cooling × 24) / Chilled Water Temp Difference (ΔT)',
    copperPipeThickness: 'Solid seamless schedule-40 pipe conduits with anti-corrosion paints.',
    ductSteelGauge: 'Non-applicable (Chilled water loop distribution through Fan Coil units)',
    ncrDeployments: [
      'Metro Super-Speciality Wing (450 TR Voltas, Faridabad)',
      'Pacific Tech Center Hub (600 TR double redundant grid, Noida)',
      'Gurugram Grand Resort Complex (2x 300 TR Air-Cooled screw)',
    ],
    challengesSolved: 'Heavy mud stagnation inside heat exchanger tubes. Solved by integrating self-cleaning debris grid filters and a constant chemical dosing system.',
    highlightProject: 'Pacific Tech Center (600 TR Double Redundant Chiller Network, 75 Days)',
  },
  'amc-services': {
    id: 'amc-services',
    title: 'SLA-Driven AMC & Quality Preventive Maintenance',
    badge: 'Preventive SLA Services',
    brief: 'Rigorous quarterly compliance checkups, chemical coil washes, and 4-hour active breakdown dispatches for high-uptime NCR server rooms.',
    machinery: 'Systematic technical tools including micron-calibrated vacuum pumps, CFM anemometers, electronic leak sensors, and current data logs.',
    materials: 'Eco-safe chemical coil cleaning solvents, genuine Daikin/Voltas manufacturer spares, authentic DuPont R-410A refrigerants.',
    standards: 'ISHRAE standard maintenance practices, ASHRAE safety ventilation limits, and Bureau of Energy Efficiency (BEE) tracking.',
    warranty: '100% genuine parts guarantee. Continuous 12-month coverage program covering gas charges and motor burns.',
    timeline: 'Quarterly continuous schedules + 4-Hour emergency breakdown reaction time across Noida, Delhi, Gurugram.',
    capacityRange: 'Supports commercial capacities from 10 TR to 2000 TR continuous loops.',
    heatLoadFormula: 'EE Ratio = (Cooling BTU output) / (Wattage Electrical input) - audited quarterly',
    copperPipeThickness: 'Systematic leak brazing with 1.2mm thick copper sleeve sleeves.',
    ductSteelGauge: 'Leak assessments conducted on existing GI layouts under positive air pressure.',
    ncrDeployments: [
      'Noida Tech Zone Server Node 4 (Constant 100% cooling AMC)',
      'Faridabad Central Prep Laboratory blocks (Sterile air AMC)',
      'DLF CyberCity HQ executive bays (Quarterly PM loop)',
    ],
    challengesSolved: 'Unplanned heating breakdowns causing heavy trading workstation outages. Solved via preventive heat-map scans and quarterly contactor updates.',
    highlightProject: 'HyperScale Server Node 4B (100% uptime guaranteed, 4-hour breakdown SLA)',
  },
  'commercial-hvac': {
    id: 'commercial-hvac',
    title: 'Custom Commercial Integrated HVAC Layouts',
    badge: 'Commercial Complexes',
    brief: 'Aesthetic, low-profile and high-performance cooling layouts custom engineered for high-street shops, luxury cafes, and schools.',
    machinery: 'High-static inverter-driven underceiling or cassette modules with dynamic fresh-air bypass gates.',
    materials: 'Vibration isolators, double-skinned acoustic damper louvers, flexible non-combustible sound attenuation connectors.',
    standards: 'National Building Code (NBC) Fire Safety guidelines, ISHRAE thermal comfort criteria for commercial zoning.',
    warranty: '3-Year comprehensive compressor backup + immediate priority AMC dispatch access.',
    timeline: '35 to 50 Days (staged deployment matching structural builder milestone deadlines).',
    capacityRange: '25 TR to 250 TR multi-split networks.',
    heatLoadFormula: 'Zonal Cooling Load = Solar Gain + Occupancy Load + Lighting BTUs + Gaseous air charge',
    copperPipeThickness: '0.9mm deoxidized copper with chemical barrier tapes.',
    ductSteelGauge: '24 Gauge galvanized iron conduits for secondary ceiling runs.',
    ncrDeployments: [
      'Nouveau CP Fashion Retail (Aesthetic cassette arrays, Delhi)',
      'Delhi Public Campus block labs (Double-split duct systems)',
      'Gurugram High-Street Commercial Hub (150 TR multi-zone VRV)',
    ],
    challengesSolved: 'Drafty high-velocity air flows causing customer discomfort. Solved via 4-way round-flow diffusers and micro-velocity registers.',
    highlightProject: 'NouveauCP High-Street Outlet (45 TR Cassette system, completed in 14 days)',
  },
  'industrial-hvac': {
    id: 'industrial-hvac',
    title: 'Severe-Duty Industrial Cooling & Climate Controls',
    badge: 'Industrial & Heavy Tonnage',
    brief: 'Double-skinned Air Washers and heavy packaged evaporators built to tolerate high particulate loads inside warehouses.',
    machinery: 'Heavy Voltas Double-Skinned Air Handling Units paired with coarse pre-filters and high-pressure blowers.',
    materials: 'High-alloy carbon steel frames, rust-resistant aluminum fins, heavy anti-static synthetic fiber filter media.',
    standards: 'ASHRAE Standard 62.1 Ventilation index verification, EN 1822 particulate air standards Class G4.',
    warranty: '5-Year robust industrial shell support + direct line factory technical engineer supervision.',
    timeline: '45 to 70 Days (rigging crane maneuvers, structural calculations matching logistics layouts).',
    capacityRange: '150 TR to 1500 TR industrial climate systems.',
    heatLoadFormula: 'Sensible Heat Ratio (SHR) = Sensible Heat / Total Heat (optimized for high relative humidity zones)',
    copperPipeThickness: '1.2mm heavy wall thickness conduit holding refrigerant pools.',
    ductSteelGauge: '20 Gauge ultra-rigid reinforced steel sheets.',
    ncrDeployments: [
      'TATA Logistics Depot (Bilaspur, 400 TR Packaged grid)',
      'Faridabad Rubber Vulcanizing factory (High-exhaust ventilation)',
      'Sonipat Industrial Cargo center (Heavy packaged evaporators)',
    ],
    challengesSolved: 'Severe dust stagnation clogging fine air filters within 48 hours. Solved via automated wash-out coarse pre-filter grids and exhaust extractors.',
    highlightProject: 'Bilaspur Logistics Depot (300 TR Packaged ducting, finished on 40-day scale)',
  },
};
