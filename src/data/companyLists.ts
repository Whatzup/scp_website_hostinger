import { COMPANY } from '../config/company';

export interface CareerOpportunity {
  id: string;
  title: string;
  type: string;
  experience: string;
  location: string;
  description: string;
  requirements: string[];
}

export const BRANDS_SHOWCASE = [
  {
    id: 'daikin',
    name: 'Daikin',
    status: 'Authorized Daikin Platinum Dealer',
    badge: 'Genuine Equipment & Manufacturer Warranty Assured',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400',
    certificateNo: COMPANY.certificates.daikin,
    warrantyText: 'Up to 5 Years Compressor Warranty directly backed by Daikin India.',
    description:
      'Direct authorization for sales, custom system design, precision engineering, testing, commissioning, and specialized VRV/VRF AMC services.',
  },
  {
    id: 'voltas',
    name: 'Voltas',
    status: 'Authorized Voltas Commercial Partner',
    badge: 'TATA Enterprise Quality Assurance',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400',
    certificateNo: COMPANY.certificates.voltas,
    warrantyText: 'Voltas certified on-site warranty Support and genuine OEM spares replacement.',
    description:
      'Fully certified to design, supply, install and service high-tonnage package units, ducted systems, and custom scroll chillers.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirement Analysis',
    desc: 'Our senior consultants evaluate structural drawings, conduct solar heat gain mapping, and determine the exact CFM & TR values.',
  },
  {
    step: '02',
    title: 'Site Inspection & Survey',
    desc: 'Expert physical survey of duct corridors, outdoor condenser load structures, ceiling clearance heights, and power entry ports.',
  },
  {
    step: '03',
    title: 'Custom HVAC Engineering',
    desc: 'Our in-house design office drafts detailed 3D AutoCAD/Revit layouts, conducts air loop simulations, and chooses the optimal VRV/Chiller model.',
  },
  {
    step: '04',
    title: 'Itemized Proposal & Quote',
    desc: 'Uncompromisingly transparent billing without hidden margins. Every pipe length, outdoor unit frame, and damper control itemized.',
  },
  {
    step: '05',
    title: 'Client Engineering Review',
    desc: 'Collaborative walk-through of the design blueprints to verify zoning, user terminal placements, and energy-conservation variables.',
  },
  {
    step: '06',
    title: 'Direct Factory Procurement',
    desc: 'Equipment sourced directly from authorized Daikin and Voltas factories with individual serial numbers registered for official warranties.',
  },
  {
    step: '07',
    title: 'Precision On-Site Installation',
    desc: 'Conducted by certified engineers. Focus on double insulated copper, professional silver brazing, and rigid ceiling hangers.',
  },
  {
    step: '08',
    title: 'Rigorous Pressure Testing',
    desc: 'Mandatory 48-hour 450 PSI nitrogen pressure holding test followed by electronic vacuum testing down to 500 microns to secure 0% leak risk.',
  },
  {
    step: '09',
    title: 'Commissioning & Handover',
    desc: 'Balancing air dampers using computerized anemometers. Handover of final drawings, electrical charts, maintenance manuals, and operator guidance.',
  },
  {
    step: '10',
    title: '24×7 Premium AMC Support',
    desc: 'Continuous priority scheduling under annual maintenance contracts to verify operating pressures, prevent scale coils, and guarantee zero downtime.',
  },
];

export const CAREER_OPPORTUNITIES: CareerOpportunity[] = [
  {
    id: 'car-1',
    title: 'Lead HVAC Project Engineer',
    type: 'Full-Time (On-Site)',
    experience: '5+ Years in Commercial Site Management',
    location: 'NCR Headquarters, Gurugram',
    description:
      'Supervise multi-room VRV installation contracts, coordinate manual drafts with execution teams, and ensure ASHRAE quality guidelines.',
    requirements: [
      'B.Tech / Diploma in Mechanical Engineering',
      'Strong proficiency representing VRV piping blueprints on AutoCAD',
      'Past experience leading team crews for Daikin or Voltas equipment installations',
      'Excellent client relationship communication and progress reporting skills',
    ],
  },
  {
    id: 'car-2',
    title: 'Technical HVAC Maintenance Sales Engineer',
    type: 'Full-Time (Hybrid)',
    experience: '3+ Years in B2B AMC Contracts Sales',
    location: 'NCR Headquarters, Gurugram',
    description:
      'Develop commercial industrial Annual Maintenance Contract (AMC) pitches, analyze thermal scope for corporate parks, and submit custom pricing matrices.',
    requirements: [
      'Experience in technical sales specifically for chillers, VRF, or large ducting installations',
      'Capable of conducting basic refrigeration loading estimates for site surveys',
      'Familiar with Northern India corporate, hotel, and school client structures',
    ],
  },
  {
    id: 'car-3',
    title: 'Senior Master HVAC Welder & Brazing Technician',
    type: 'Full-Time (Field)',
    experience: '6+ Years in High Pressure Copper Brazing',
    location: 'Delhi NCR Region',
    description:
      'Execute high-precision copper line brazing, vacuum tests, and troubleshooting of nitrogen pressure holding setups.',
    requirements: [
      'ITI Certification in AC & Refrigeration Mechanics',
      'Excellent physical skill for high-elevation copper brazing and safe rigging work',
      'Demonstrated expertise detecting hairline gas leaks with electronic halogen detectors',
    ],
  },
  {
    id: 'car-4',
    title: 'Site Logistics & Installation Supervisor',
    type: 'Full-Time (Field)',
    experience: '4+ Years in Air Conditioning Projects Care',
    location: 'Noida / Greater Noida Projects Hub',
    description:
      'Govern on-site safety rules, coordinate timely delivery of dampers, units and insulation coils, and organize technician shifts.',
    requirements: [
      'Experience in supervising sub-contracted AC mechanics',
      'Fluency with on-site worker safety protocols and materials tracking spreadsheets',
      'Fast problem-solving capability dealing with site clearance hurdles',
    ],
  },
];
