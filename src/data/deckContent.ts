export { DECK_STATS, DECK_SECTORS, DECK_PROJECT_REFS } from './deckStats';

export const DECK_PRODUCTS = [
  {
    title: 'Cassette AC',
    desc: 'Daikin multi-direction recessed ceiling cassettes for silent, uniform office cooling.',
  },
  {
    title: 'Heavy Tower AC',
    desc: 'Floor-standing high-volume column cabinets designed for lobbies and large showrooms.',
  },
  {
    title: 'High-Static Ductable AC',
    desc: 'Concealed centralized duct runs matched with aesthetic linear ceiling air diffusers.',
  },
  {
    title: 'Commercial Chiller Lines',
    desc: 'Voltas scroll chillers and multi-split condensers for continuous commercial duty cycles.',
  },
  {
    title: 'VRV / VRF Systems',
    desc: 'Daikin & Voltas multi-circuit variable refrigerant flow platforms for energy benchmarks.',
  },
  {
    title: 'Air Washers & Scrubbers',
    desc: 'Heavy industrial evaporative ventilation and kitchen grease exhaust hood systems.',
  },
];

export const DECK_ACHIEVEMENTS = [
  {
    title: 'Multiple Hotels Served',
    desc: 'Completed mechanical laying, copper brazing, and terminal commissioning for boutique hotels and guest blocks in Gurugram.',
  },
  {
    title: '5+ Major Sectors Served',
    desc: 'Demonstrated capabilities across commercial, hospitality, institutional, industrial, and residential societies.',
  },
  {
    title: 'Daikin Platinum Authorized',
    desc: 'Factory-certified sales, sizing, pipeline design, nitrogen vacuum testing, and genuine Daikin warranty support.',
  },
  {
    title: 'Voltas Commercial Support',
    desc: 'Authorized supply partner for Voltas commercial VRV/VRF, heavy ductable packages, and scroll chiller platforms.',
  },
];

export const DECK_WORKFLOW_STEPS = [
  { num: '1', title: 'Discuss', desc: 'Requirements, tonnage calculation, and thermal load survey.' },
  { num: '2', title: 'Visit', desc: 'Physical check of ceiling clearance, ducts, and condenser nodes.' },
  { num: '3', title: 'Recommend', desc: 'Heat load charts, energy audits, and itemized quotations.' },
  { num: '4', title: 'Install', desc: 'Insulated copper piping, brazing, and nitrogen pressure testing.' },
  { num: '5', title: 'Support', desc: 'Preventive AMC SLA scheduling and maintenance protection.' },
];

export const DECK_SERVICES = [
  {
    num: '01',
    title: 'Technical Consultation',
    desc: 'Heat sizing charts, solar gain evaluation, and dBA acoustic limit planning.',
    borderClass: 'border-t-[#1960a3]',
  },
  {
    num: '02',
    title: 'HVAC Sizing & Sales',
    desc: 'Genuine OEM equipment direct from Daikin and Voltas factory inventories.',
    borderClass: 'border-t-[#1960a3]',
  },
  {
    num: '03',
    title: 'Custom AC Installation',
    desc: 'Concealed ductables, double-insulated copper piping, and condenser trusses.',
    borderClass: 'border-t-[#1960a3]',
  },
  {
    num: '04',
    title: 'Multi-Zone VRV Support',
    desc: 'Multi-split high-tonnage systems with variable refrigerant load balancing.',
    borderClass: 'border-t-[#ff7c1a]',
  },
  {
    num: '05',
    title: 'Scheduled AMC Audits',
    desc: 'High-pressure coil washing, chemical descaling, and electrical node audits.',
    borderClass: 'border-t-[#ff7c1a]',
  },
  {
    num: '06',
    title: 'Fast Breakdown Support',
    desc: 'Rapid diagnosis of refrigerant pressure, relays, sensors, and blowers.',
    borderClass: 'border-t-[#ff7c1a]',
  },
];

export const DECK_TIMELINE_STAGES = [
  {
    stage: '1. BEFORE:',
    text: 'Site review, physical blueprint fitment survey, and route planning.',
    colorClass: 'text-[#1960a3]',
    rgb: [0, 32, 69] as const,
  },
  {
    stage: '2. DURING:',
    text: 'Neat physical laying, vacuum holds, and 450 PSI nitrogen pressure testing.',
    colorClass: 'text-[#ff7c1a]',
    rgb: [255, 124, 26] as const,
  },
  {
    stage: '3. AFTER:',
    text: 'Airflow balancing, electrical charts, and maintenance guide handovers.',
    colorClass: 'text-[#10b981]',
    rgb: [16, 185, 129] as const,
  },
];

export const DECK_WHY_PILLARS = [
  {
    title: 'Authorized Brand Partnerships',
    desc: 'Direct factory channels of Daikin Platinum & Voltas Commercial with active warranties.',
    boxClass: 'bg-blue-50/50 border-blue-100',
  },
  {
    title: 'Neat Installation Finish',
    desc: 'Rigid pipe supports, insulated channels, and complete commissioning airflow reports.',
    boxClass: 'bg-orange-50/50 border-orange-100',
  },
  {
    title: 'Responsive 24/7 SLA Support',
    desc: 'Priority technicians dispatched for critical server nodes and managed commercial sites.',
    boxClass: 'bg-emerald-50/50 border-emerald-100',
  },
];

export const DECK_INDUSTRIES = [
  { letter: 'H', name: 'Hotels & Motels', use: 'Guest rooms, lobbies, and central air handling loops.', badgeClass: 'bg-blue-100 text-blue-600' },
  { letter: 'R', name: 'Restaurants & Cafes', use: 'Dining climate control matched with powerful kitchen hoods.', badgeClass: 'bg-orange-100 text-[#ff7c1a]' },
  { letter: 'I', name: 'Institutions & Labs', use: 'Ultra-silent classrooms, lecture theaters, and exam rooms.', badgeClass: 'bg-emerald-100 text-[#10b981]' },
  { letter: 'O', name: 'Corporate Offices', use: 'Multi-zone VRVs to allow individual thermal levels.', badgeClass: 'bg-cyan-100 text-cyan-600' },
  { letter: 'S', name: 'Showrooms & Retail', use: 'Load-adaptive cooling matching morning vs crowd peaks.', badgeClass: 'bg-indigo-100 text-indigo-600' },
  { letter: 'W', name: 'Industrial Units', use: 'Evaporative air washers, exhaust grids, and production ducting.', badgeClass: 'bg-amber-100 text-amber-600' },
];
