import {
  Clock,
  Bolt,
  ShieldCheck,
  Zap,
  Thermometer,
  Award,
  Navigation,
  Calendar,
  Settings2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { COMPANY } from '../config/company';

export interface WhyChooseItem {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  badge: string;
  bullets: string[];
}

interface SmartTipItem {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'daikin',
    title: 'Authorized Daikin Dealer',
    desc: 'Official direct Platinum channel partner. Full factory warrantee backup & direct priority dispatch for VRV systems.',
    icon: Award,
    badge: 'Platinum Partner',
    bullets: [
      'Direct procurement with 100% genuine QR-scannable warranty validation codes.',
      "Platinum channel priority access to Daikin's advanced VRV systems, chillers, and cassettes.",
      'Expert sizing and piping layout calculation supported directly by Daikin factory engineers.',
      "Specialized installation training certified annually at Daikin's state-of-the-art academy.",
    ],
  },
  {
    id: 'voltas',
    title: 'Authorized Voltas Dealer',
    desc: 'TATA Enterprise alliance. Direct industrial product pricing, genuine spare parts loop, and factory engineer backup.',
    icon: ShieldCheck,
    badge: 'TATA Enterprise',
    bullets: [
      'Direct-from-factory TATA Enterprise industrial pricing contracts with zero distributor markups.',
      'Full factory backing with access to genuine Voltas spare parts and copper loop replacements.',
      'Priority resolution channel directly tied to Voltas North India regional technical service team.',
      'Certified execution of high-volume Voltas commercial air washers and ducted units.',
    ],
  },
  {
    id: 'survey',
    title: 'Site Survey & Load Sizing',
    desc: 'Formally-drafted heat load calculation reports with accurate CFM/Tonnage ratios, completely free pre-booking.',
    icon: Navigation,
    badge: 'Scientific Rigor',
    bullets: [
      'Multi-point infrared thermal load analysis to register room insulation & solar heat gain factors.',
      'Fully computerized heat load sheets calculating the standard heat ingress in BTU per hour.',
      'Direct CFM (Cubic Feet per Minute) balancing recommendations to avoid dead zones.',
      'Sizing calculations done under ASHRAE / ISHRAE guidelines to prevent equipment over-tonnage.',
    ],
  },
  {
    id: 'installation',
    title: 'End-to-End Installation',
    desc: 'In-house rigging crew, computerized duct metal layouts, and nitrogen pressure holds up to 450 PSI hold verified.',
    icon: Settings2,
    badge: 'Zero-contracting',
    bullets: [
      '100% in-house rigging and piping technicians — no third-party subcontractors used.',
      'Multi-day nitrogen dry pressure holds testing up to 450 PSI to guarantee leakproof refrigeration loops.',
      'Precision CNC pre-fabricated galvanized iron duct layouts for minimal static pressure drop.',
      'High-grade fire-retardant nitrile rubber insulation wrapping to prevent condensation.',
    ],
  },
  {
    id: 'amc',
    title: 'AMC & Maintenance',
    desc: 'Structured Quarterly maintenance SLA. 4-hour breakdown responses active across NCR corporate regions.',
    icon: Calendar,
    badge: '24/7 Support',
    bullets: [
      'Guaranteed 4-hour breakdown response with direct ticket dispatch in NCR.',
      'Quarterly preventive SLA visits including coil chemical treatment and system status analysis.',
      'Comprehensive refrigerant top-up tracking and electrical current load logging at each cycle.',
      'Energy audit report included annually to track continuous cooling performance stats.',
    ],
  },
  {
    id: 'engineers',
    title: 'Experienced HVAC Engineers',
    desc: 'Supervised exclusively by ISHRAE certified engineers with combined decades executing mega commercial layouts.',
    icon: Bolt,
    badge: 'Staff Expertise',
    bullets: [
      'Led by senior engineers holding prestigious ISHRAE and ASHRAE active credentials.',
      `Over ${COMPANY.stats.completedProjects}+ successful mega-scale blueprints executed across commercial plazas & industrial sites.`,
      'Thorough safety and rigging certifications strictly maintained by our safety coordinators.',
      'Advanced knowledge in modern variable refrigerant volume (VRV) layout structures.',
    ],
  },
  {
    id: 'delivery',
    title: 'On-Time Project Delivery',
    desc: 'Gantt-tracked milestone coordination. Strict SLA penalties to guarantee absolute on-time cooling handover.',
    icon: Clock,
    badge: '100% On-Time',
    bullets: [
      'Gantt-chart project scheduling mapped during kickoff and checked in weekly sprints.',
      'Transparent SLA clause detailing standard credit penances if schedules are delayed.',
      'Direct site managers assigned to coordinate on-site with civil work contractors.',
      'Pre-fabricated material runs executed ahead of time to eliminate supply-chain waiting periods.',
    ],
  },
  {
    id: 'pan-india',
    title: 'PAN India Service',
    desc: 'Symmetrical dispatch offices in Delhi, Noida, Mumbai, and Bengaluru to coordinate regional infrastructure.',
    icon: Zap,
    badge: 'National Scale',
    bullets: [
      'Central engineering command offices in Delhi, Noida, Mumbai, and Bengaluru.',
      'Regional material storage hubs ensuring on-site parts availability.',
      'Cross-regional mobilization capabilities for enterprise clients with multiple projects.',
      'Centralized cloud support system ensuring uniform service quality nationwide.',
    ],
  },
];

export const SMART_TIPS: SmartTipItem[] = [
  {
    title: 'Set thermostat to 24°C',
    desc: 'Each degree below 24°C increases your electricity consumption metrics by approximately 6%. 24°C is the commercial sweet spot for optimal compressor power draw.',
    icon: Thermometer,
  },
  {
    title: 'Use ceiling fans in tandem',
    desc: 'Ceiling fans create a wind-chill cooling effect that makes the interior temperature feel 2 degrees cooler without stressing the AC unit.',
    icon: Clock,
  },
  {
    title: 'Maintain door and window thermal seals',
    desc: 'Tiny leaks in window rubber profiles allow warm air to bleed inside, forcing your AC to run extended cooling seasons. Seal them with affordable foam tapes.',
    icon: ShieldCheck,
  },
  {
    title: 'Wash standard filters twice a month',
    desc: 'Clean filters maximize the air density intake of the blower fan, reducing the starting current stress of the indoor unit by 15%.',
    icon: Zap,
  },
];
