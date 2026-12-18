export interface ProjectSection {
  id: string;
  clientName: string;
  location: string;
  industry: string;
  hvacCapacity: string;
  brandUsed: 'Daikin' | 'Voltas';
  areaCovered: string;
  duration: string;
  challenges: string;
  solution: string;
  afterImg: string;
  year: string;
}

export interface MapPin {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  projectsCount: number;
  highlightProject: string;
}

export const SAVED_PROJECTS: ProjectSection[] = [
  {
    id: 'proj-1',
    clientName: 'Shree Ram Dhaba',
    location:
      'CD Chowk, Opposite Omaxe Mall, Badshahpur Sohna Rd, Sector 48, Gurugram, Haryana 122018',
    industry: 'Hotels',
    hvacCapacity: '40 TR Ductable Air Conditioning Units',
    brandUsed: 'Daikin',
    areaCovered: '18,000 Sq Ft',
    duration: '25 Days',
    year: '2026',
    challenges:
      'Faced extremely high sensible heat from traditional clay ovens (tandoors) in the kitchen and heavy footfall density. Pre-existing setups struggled with constant thermal short-circuiting and poor exhaust air balance.',
    solution:
      'Designed and installed high-static pressure Daikin Ductable AC units integrated with custom variable-frequency kitchen hood scrubbers. Formulated a low-velocity fresh air dilution corridor to provide seamless air distribution under strict silent parameters.',
    afterImg:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'proj-2',
    clientName: 'Zakir Husain College',
    location: 'Jawaharlal Nehru Marg, Opp. Ramlila Ground, New Delhi, Delhi 110002',
    industry: 'Schools',
    hvacCapacity: '120 TR VRV V-Series Systems',
    brandUsed: 'Daikin',
    areaCovered: '35,000 Sq Ft',
    duration: '45 Days',
    year: '2025',
    challenges:
      'Retrofitting modern high-capacity climate control in a historic, active educational campus. The system required extreme sound dampening (under 28dB) in lecture theaters and the central library block during examinations.',
    solution:
      'Engineered a centralized Daikin VRV V-Series platform with outdoor condensers mounted on custom iron girders with spring isolation. Fitted indoor ducted cassettes with double-insulated supply conduits and motorized zoning dampers for on-demand conservation.',
    afterImg:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'proj-3',
    clientName: 'Jumpoline Tulip Violet Society',
    location: 'Tulip Violet Society, Sector 69, Gurugram, Haryana 122101',
    industry: 'Societies',
    hvacCapacity: '75 TR VRV Systems',
    brandUsed: 'Voltas',
    areaCovered: '28,000 Sq Ft',
    duration: '35 Days',
    year: '2025',
    challenges:
      'The high-profile housing society clubhouse, sports zones, and library required customizable power-apportioning metrics per zone. Total acoustic isolation was mandatory near reading rooms and wellness studios.',
    solution:
      'Designed and commissioned high-performance Voltas VRV systems integrated with smart Proportional Power Distribution (PPD) managers to compute exact power load shares. Installed anti-vibration rubber hangers and canvas-lined acoustic adapters to remove mechanical noise.',
    afterImg:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'proj-4',
    clientName: 'One Stayz Hotel',
    location: 'Sector 38, near Medanta, Gurugram, Haryana 122001',
    industry: 'Hotels',
    hvacCapacity: '60 TR Centralized VRV Systems',
    brandUsed: 'Daikin',
    areaCovered: '20,000 Sq Ft',
    duration: '30 Days',
    year: '2026',
    challenges:
      'Required discrete, luxury-grade climate control across all executive hotel suites with no visible grilles or machinery to maintain the room aesthetics. Needed automatic power shutdown for vacant guest rooms.',
    solution:
      'Deployed Daikin Low-Height Slim Cassettes recessed fully in false ceiling trims, outfitted with linear Slot Diffusers. Connected all room units to magnetic card-switch interfaces, automatically setting units to highly efficient ECO levels upon checkout.',
    afterImg:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'proj-5',
    clientName: 'Limewood Stay Hotel',
    location: 'Plot 1426, Sector 38, Near Medanta Medicity, Gurugram, Haryana 122001',
    industry: 'Hotels',
    hvacCapacity: '85 TR Daikin VRV & Ventilation Systems',
    brandUsed: 'Daikin',
    areaCovered: '25,000 Sq Ft',
    duration: '35 Days',
    year: '2025',
    challenges:
      'Strict silent recovery limits (below NC-25) were requested by management due to many international medical guests staying post-recovery. Needed localized IAQ (Indoor Air Quality) filtration against fine urban PM2.5 dust.',
    solution:
      'Designed a multi-circuit Daikin VRV system complete with high-efficiency PM2.5 filters and dedicated energy recovery ventilators (ERV). Implemented specialized dual-density acoustic sound mufflers inside return air plenums.',
    afterImg:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'proj-6',
    clientName: 'Mod Avenue Hotel',
    location: 'DLF Phase 3, Sector 24, Cyber City Area, Gurugram, Haryana 122002',
    industry: 'Hotels',
    hvacCapacity: '50 TR High-Static Ductable Systems',
    brandUsed: 'Voltas',
    areaCovered: '15,000 Sq Ft',
    duration: '24 Days',
    year: '2026',
    challenges:
      'Compact modern multi-tier layout with very small physical areas for outdoor condenser frames on the roof. Critical concern regarding structural noise transmission into high-end guest rooms.',
    solution:
      'Designed a heavy cantilevering metal base extending safely off the parapet walls, embedded with heavy-duty Voltas spring-vibration absorbers. Tailored multi-step pressure nitrogen drying on custom refrigerant risers.',
    afterImg:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
  },
];

export const MAP_PINS_DATA: MapPin[] = [
  {
    id: 'pin-delhi',
    name: 'Delhi Core',
    coordinates: { x: 45, y: 38 },
    projectsCount: 162,
    highlightProject: 'Zakir Husain Delhi College (120 TR VRV)',
  },
  {
    id: 'pin-gurgaon',
    name: 'Gurugram HQs',
    coordinates: { x: 25, y: 65 },
    projectsCount: 202,
    highlightProject:
      'Shree Ram Dhaba (Sec 48), One Stayz & Limewood Stay (Sec 38), Mod Avenue (DLF Ph 3) & Jumpoline Tulip Violet (Sec 69)',
  },
  {
    id: 'pin-noida',
    name: 'Noida Tech Center',
    coordinates: { x: 70, y: 50 },
    projectsCount: 114,
    highlightProject: 'Noida Sector 62 Commercial VRV & SLA Support Installations',
  },
  {
    id: 'pin-faridabad',
    name: 'Faridabad Industrial',
    coordinates: { x: 60, y: 80 },
    projectsCount: 84,
    highlightProject: 'Industrial Ventilation & Packaged Ducted HVAC Builds',
  },
  {
    id: 'pin-ghaziabad',
    name: 'Ghaziabad Town',
    coordinates: { x: 80, y: 25 },
    projectsCount: 52,
    highlightProject: 'Authorized Daikin Premium HVAC Partner Projects',
  },
];
