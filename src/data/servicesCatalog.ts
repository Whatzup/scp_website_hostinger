export interface ServiceCatalogItem {
  id: string;
  title: string;
  image: string;
  desc: string;
  benefits: string[];
  specs: string;
  cfmRate: string;
}

export const SERVICES_CATALOG: ServiceCatalogItem[] = [
  {
    id: 'vrv-vrf',
    title: 'VRV / VRF Systems',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400',
    desc: 'Variable refrigerant volume systems delivering independent modular climate zones with up to 45% electricity conservation.',
    benefits: [
      'Zoned temperature control matching room occupancy',
      'Direct energy reduction (inverter speed scrolls)',
      'Extremely quiet indoor operation (< 19 dB)',
    ],
    cfmRate: 'Variable auto CFM',
    specs:
      'Daikin VRV V-Series & Voltas Scroll VRF engineering layouts. Copper piping hold tested up to 48 hours under 450 PSI dry nitrogen code. Ideal for offices and luxury residences.',
  },
  {
    id: 'ducted-ac',
    title: 'Ducted AC',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400',
    desc: 'Uniform high-volume cool air dissemination through low-profile ceiling conduits paired with aesthetic linear diffusers.',
    benefits: [
      '100% invisible cooling hidden in ceiling voids',
      'Perfect symmetrical air circulation',
      'Heavy-duty hot summer protection',
    ],
    cfmRate: '600 - 2,400 CFM',
    specs:
      'Fabricated galvanized iron (GI) conduits with 12mm thermal nitrile rubber insulation coating to prevent condensation dripping.',
  },
  {
    id: 'cassette-ac',
    title: 'Cassette AC',
    image:
      'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400',
    desc: 'Universal 360-degree round-flow air distribution ceiling units perfect for commercial shops, cafes, and open offices.',
    benefits: [
      'Multi-directional 4-way ambient air sweep',
      'Built-in high lift condensate drain pumps',
      'Elegant low-profile architectural ceiling integration',
    ],
    cfmRate: '400 - 1,500 CFM',
    specs:
      'Modern Daikin and Voltas Multi-split inverter cassette installations. Direct hookup to outdoor multi-condenser panels.',
  },
  {
    id: 'chillers',
    title: 'Chillers',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400',
    desc: 'High-tonnage scroll and screw chilled water networks designed for mass scale corporate parks, retail malls, and hospitals.',
    benefits: [
      'Lowest operational cost per Ton above 100 TR',
      'Redundant water pumps for 100% continuous runtime',
      'Precise HVAC load matching',
    ],
    cfmRate: 'Exceeding 5,000 CFM',
    specs:
      'Voltas central scroll chiller installations coupled with high-efficiency fan coil units (FCU) and custom condenser cooling towers.',
  },
  {
    id: 'package-units',
    title: 'Package Units',
    image:
      'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=400',
    desc: 'Self-contained rooftop or side-mounted single-cabinet HVAC units ideal for open halls, bank branches, and warehouses.',
    benefits: [
      'All cooling components built in one single cabinet',
      'No refrigerant piping required at construction site',
      'Highly versatile ductable static pressures',
    ],
    cfmRate: '1,200 - 4,500 CFM',
    specs:
      'Voltas and Daikin outdoor-grade weatherproofed packages with scroll compressors, factory tested and charged with R-410A gas.',
  },
  {
    id: 'ahu-systems',
    title: 'AHU Systems',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400',
    desc: 'Double-skinned Air Handling Units engineered for positive air pressures, hospital cleanrooms, and surgical ICU wings.',
    benefits: [
      'Pre-fitted with certified 3-stage HEPA filters',
      'Integrated UVGI light rings for bacteria destruction',
      'Precise absolute fresh-air intake indexing',
    ],
    cfmRate: '1,500 - 15,000 CFM',
    specs:
      'Fully compliant with clinical air standards. Rigid polyurethane foam insulated panels paired with spark-proof blowers.',
  },
  {
    id: 'ventilation-systems',
    title: 'Ventilation Systems',
    image:
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=400',
    desc: 'Heavy mechanical air extraction systems designed for basements, industrial warehouses, and toxic factory exhaust.',
    benefits: [
      'Rapid room freshness replenishment rate',
      'Positive basement air displacement',
      'High humidity extraction indices',
    ],
    cfmRate: '2,000 - 30,000 CFM',
    specs:
      'Axial-flow fan rigs coupled with fire-rated steel fire dampers, compliant with National Building Code (NBC) safety controls.',
  },
  {
    id: 'cleanroom-hvac',
    title: 'Clean Room HVAC',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400',
    desc: 'Ultra-low particle count cleanroom setups with terminal HEPA modules designed for pharma plants, solar labs, and micro-electronics.',
    benefits: [
      'Maintains absolute Class 100 to Class 10,000 rating',
      'Strict relative humidity regulation within ±2% limit',
      'Symmetrical laminar fresh air currents',
    ],
    cfmRate: 'Up to 25,000 CFM',
    specs:
      'Double insulated duct arrays with zero static friction, terminal custom HEPA registers, real-time particle sensors.',
  },
  {
    id: 'industrial-cooling',
    title: 'Industrial Cooling',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400',
    desc: 'Specialized low-temperature process cooling networks, chemical machinery coolant jackets, and factory floor blast units.',
    benefits: [
      'Steady thermal output within ±0.5°C threshold',
      'Heavy dust-tolerant filter cages',
      'Corrosion resistant copper fins',
    ],
    cfmRate: 'High Static Pressure',
    specs:
      'Chemical process thermal calculation designs. Direct expansion evaporator setups or secondary glycol loop piping installation.',
  },
];
