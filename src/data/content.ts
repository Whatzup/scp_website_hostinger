import type { Article, FAQItem, Review } from '../types';

export const DEFAULT_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    rating: 5,
    comment:
      'Quick help when our cooling stopped suddenly during the heaviest heatwave! The technician arrived in under an hour.',
    serviceType: 'Home AC Care',
    date: '2026-06-15',
  },
  {
    id: '2',
    name: 'Amina Sheikh',
    rating: 5,
    comment:
      'Super professional service. They deep cleaned our multi-split office units over the weekend. Highly recommend the MSME AMC package!',
    serviceType: 'Office Support',
    date: '2026-06-12',
  },
  {
    id: '3',
    name: 'Vikram Singh',
    rating: 4,
    comment:
      'Very polite crew. They explained why our gas pressure was low, fixed the leak on the spot, and tested everything properly before leaving.',
    serviceType: 'General AC Repair',
    date: '2026-06-10',
  },
  {
    id: '4',
    name: 'Neha Sharma',
    rating: 5,
    comment:
      'Highly transparent pricing and helpful advice. The smart eco-tips actually helped lower our electricity bill this month.',
    serviceType: 'Home AC Care',
    date: '2026-06-08',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Services',
    question: 'What is the commercial difference between VRF and VRV air conditioning systems?',
    answer:
      'Technically, VRV (Variable Refrigerant Volume) is a registered trademark of Daikin, whereas VRF (Variable Refrigerant Flow) is the generic industry term used by Voltas and other brands. Both systems operate on variable-speed inverter compressors, delivering high-performance customized flow to individual spatial zones, cutting energy use by up to 40% compared to standard package units.',
  },
  {
    id: 'faq-2',
    category: 'Pricing',
    question:
      'Why should a commercial project choose an authorized direct dealer over a local contractor?',
    answer:
      'Buying from an Authorized Platinum Dealer like KD AC | Super Cool Projects guarantees 100% genuine equipment straight from the factories, preserves valid manufacturer-backed warranties (up to 5 years), and ensures design layout calculations are verified under national ISHRAE guidelines. Local contractors often use counterfeit tubing or improper gauges, voiding product warranty safety.',
  },
  {
    id: 'faq-3',
    category: 'Emergency',
    question:
      'Do you offer certified 24×7 emergency cooling restoration for server rooms or ICUs?',
    answer:
      'Yes! Under our Priority Commercial AMC, we provide guaranteed SLA-backed 2-hour response dispatches across Delhi NCR. Certified mechanics with complete gas charge kits are stationed on standby specifically for continuous data center and pharmaceutical storage security.',
  },
  {
    id: 'faq-4',
    category: 'Maintenance',
    question: 'What items are certified in your 10-step HVAC quality assurance checklist?',
    answer:
      'Our installation timeline encompasses rigorous 48-hour high-pressure nitrogen tests (450 PSI) to verify copper lock integrity, micron vacuuming (down to 500 microns) to prevent system contamination, and computerized airflow balancing. We also hand over complete AutoCAD commissioning files.',
  },
  {
    id: 'faq-5',
    category: 'Services',
    question: 'How do you handle AMC services for multi-locational offices across India?',
    answer:
      'KD AC | Super Cool Projects handles standardized national HVAC AMC packages. Through our unified client portal, facility managers track quotation status, download tax invoices, schedule preventive visits, and monitor live troubleshooting progress for all branch locations in real time.',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'blog-vrv-vrf',
    category: 'ENGINEERING ADVICE',
    title: 'VRV vs VRF Systems: The Definitive Commercial Comparison',
    description:
      'Understand the specific trademark differences, energy efficiency parameters, and brand installations for modern commercial architecture.',
    readTime: '6 min read',
    date: 'June 18, 2026',
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    content: `When designing the cooling thermal load for a multi-story office or high-end residential complex, selecting the fluid mechanics paradigm is crucial. You will primarily compare VRV vs VRF.

### Trademark vs Generic Nomenclature
- **VRV (Variable Refrigerant Volume)**: Registered trademark of Daikin, who pioneered this variable-flow compression technology in 1982. It has matured across 5 generations with smart self-healing copper oil return cycles.
- **VRF (Variable Refrigerant Flow)**: The universal term used by all other HVAC brands (Voltas, Lloyd, Carrier, Hitachi). It operates on identical inverter compressor throttles, but the oil recovery algorithms and interface links differ.

### Efficiency Comparison
Standard package ACs run an all-or-nothing binary duty cycle. VRV/VRF systems continuously fine-tune the exact quantity of refrigerant flowing to individual indoor units, matching actual heat dissipation in real time. 
This dynamic balancing delivers up to **45% energy savings** for north-facing offices that receive zero direct radiation compared to southern zones.`,
  },
  {
    id: 'blog-daikin-voltas',
    category: 'BRAND COMPARISON',
    title: 'Daikin vs Voltas: Which HVAC Partner Fits Your Next Project?',
    description:
      'We tear down performance, raw compressor durability, and warranty support of these two cooling titans.',
    readTime: '5 min read',
    date: 'June 15, 2026',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    content: `Choosing between a Daikin Platinum solution or a robust Voltas setup depends on your operational parameters, localized budget constraints, and aesthetic tolerances.

### Daikin: The Premium Standard
- **Best For**: Invisible premium residential ceiling ducts, heavy multi-zone VRVs, complex variable layouts.
- **Key Advantage**: Exceptional energy efficiency indexes (ISEER), extremely low decibel footprint (down to 19 dB - silent as a whisper), and top-tier micro-climate controls.
- **Investment Level**: Higher initial cost balanced by lower monthly electric meter draw.

### Voltas: The Heavy Duty Champion
- **Best For**: High tonnage centralized chiller networks, industrial ducting plants, sturdy MSME budgets, factories.
- **Key Advantage**: Outstanding cooling performance in extreme 48°C ambient conditions. Durable robust parts designed with Tatas heritage to absorb heavy electric sags.
- **Investment Level**: Highly competitive and cost-efficient pricing with affordable OEM component supply.`,
  },
  {
    id: 'blog-hvac-cost',
    category: 'BUDGETING CORNER',
    title: 'HVAC Cost Estimation Guidelines For Large Commercial Buildings',
    description:
      'A comprehensive engineering guide breakdown of costs per square foot for ducting, package chillers, and VRVs.',
    readTime: '8 min read',
    date: 'June 10, 2026',
    imageUrl:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
    content: `How much does commercial HVAC installation run across India? Designing commercial facilities requires understanding hidden cost elements.

### Cost Breakdown per Ton (TR)
1. **Daikin VRV System**: Typically costs ₹75,000 to ₹95,000 per TR inclusive of high-efficiency outdoor units, copper layouts, and intelligent centralized panels. Includes premium quiet cassette vents.
2. **Voltas Centralized Chiller Net**: Averages ₹60,000 to ₹80,000 per TR. Highly optimal for hyper-scale structures exceeding 100,000 Sq Ft like hospitals and IT parks.
3. **Heavy Ducting Work**: Spiral or rectangular galvanized sheet metal fabrication costs approximately ₹150 to ₹250 per square meter of duct surface, varying with insulation thickness.`,
  },
];
