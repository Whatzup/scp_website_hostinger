import { COMPANY } from '../config/company';
import { SAVED_PROJECTS } from './projects';

interface DeckStatItem {
  label: string;
  desc: string;
  bgHex: string;
  rgb: readonly [number, number, number];
  subClass: string;
}

interface DeckSectorItem {
  id: 'commercial' | 'hospitality' | 'industrial' | 'institutional';
  title: string;
  desc: string;
  rgb: readonly [number, number, number];
  iconBgClass: string;
}

interface DeckProjectRef {
  name: string;
  loc: string;
  spec: string;
}

export const DECK_STATS: DeckStatItem[] = [
  {
    label: COMPANY.stats.deckYearsLabel,
    desc: 'Industry Experience',
    bgHex: 'bg-[#1960a3]',
    rgb: [25, 96, 163],
    subClass: 'text-sky-200',
  },
  {
    label: String(COMPANY.establishedYear),
    desc: 'Established Year',
    bgHex: 'bg-[#ff7c1a]',
    rgb: [255, 124, 26],
    subClass: 'text-orange-200',
  },
  {
    label: String(COMPANY.stats.authorizedBrandsCount),
    desc: 'Authorized Brands',
    bgHex: 'bg-[#1996cb]',
    rgb: [25, 150, 203],
    subClass: 'text-sky-100',
  },
  {
    label: 'Micro',
    desc: COMPANY.enterpriseTier,
    bgHex: 'bg-[#10b981]',
    rgb: [16, 185, 129],
    subClass: 'text-emerald-100',
  },
];

export const DECK_SECTORS: DeckSectorItem[] = [
  {
    id: 'commercial',
    title: 'Commercial Spaces',
    desc: 'High-tonnage ducted cassette arrays for offices, boardrooms, showrooms, retail malls, and server centers requiring balanced zoning.',
    rgb: [25, 96, 163],
    iconBgClass: 'bg-blue-50 text-[#1960a3]',
  },
  {
    id: 'hospitality',
    title: 'Hospitality Outlets',
    desc: '24/7 duty climate control for hotels, resorts, lobbies, dining spaces, and positive-exhaust commercial kitchen hoods.',
    rgb: [255, 124, 26],
    iconBgClass: 'bg-orange-50 text-[#ff7c1a]',
  },
  {
    id: 'industrial',
    title: 'Industrial & Warehousing',
    desc: 'High-static ventilation ducts, evaporative air washers, and robust exhaust scrubbers for warehouses, cleanrooms, and factories.',
    rgb: [16, 185, 129],
    iconBgClass: 'bg-emerald-50 text-[#10b981]',
  },
  {
    id: 'institutional',
    title: 'Institutional Complexes',
    desc: 'Low-noise (dBA) ultra-quiet VRV systems with high IAQ filtration designed for schools, medical centers, and college libraries.',
    rgb: [25, 150, 203],
    iconBgClass: 'bg-cyan-50 text-cyan-600',
  },
];

// Derived directly from canonical SAVED_PROJECTS to avoid duplicate project lists.
const shortenLocation = (loc: string) => {
  const parts = loc.split(',').map((p) => p.trim());
  return parts.length >= 3 ? parts.slice(-3, -1).join(', ') : loc;
};

export const DECK_PROJECT_REFS: DeckProjectRef[] = SAVED_PROJECTS.map((proj) => ({
  name: proj.clientName,
  loc: shortenLocation(proj.location),
  spec: `${proj.hvacCapacity} (${proj.brandUsed})`,
}));
