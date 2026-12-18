export interface OfficeLocation {
  id: string;
  label: string;
  tag: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  hours: string;
  ext?: string;
}

export const COMPANY = {
  // Brand & Legal Identity
  name: 'KD AC | Super Cool Projects',
  shortName: 'Super Cool Project',
  legalEntityName: 'KD AC | Super Cool Projects Private Limited',
  initials: 'SC',
  tagline: 'Reliable cooling for commercial spaces.',
  subHeadline: 'HVAC Engineering & Contracting',
  websiteUrl: 'https://www.supercoolprojects.com',
  deckUrl: 'https://www.supercoolprojects.com',

  // Primary Contact Details
  // Note: Unresolved conflict flagged between primary web contact set (+91 99066 66452 / book@supercool.in / Sector 49)
  // and Company Profile deck set (9718145302 / supercoolproject03@gmail.com / Signum 36 & Sector 57).
  // Update these canonical fields here to reflect the owner's confirmed single primary contact set.
  phoneDisplay: '+91 99066 66452',
  phoneHref: 'tel:+919906666452',
  whatsappDigits: '919906666452',
  whatsappUrl: 'https://wa.me/919906666452',
  email: 'book@supercool.in',
  emailHref: 'mailto:book@supercool.in',

  // Deck Contact Details (preserved pending owner reconciliation of conflicting pairs)
  deckPhoneDisplay: '+91 99066 66452',
  deckEmail: 'book@supercool.in',
  legacyDeckPhone: '9718145302',
  legacyDeckEmail: 'supercoolproject03@gmail.com',

  // Office Addresses
  primaryAddress: 'G-14, Sector 49, Sohna Road, Gurugram, Haryana - 122018',
  primaryMapsUrl: 'https://maps.google.com/?q=Sector+49,+Sohna+Road,+Gurugram',
  cityRegion: 'Gurugram, Haryana',
  stations: [
    {
      id: 'gurugram-hq',
      label: '1. Gurugram Headquarters',
      tag: 'MAIN LABS',
      addressLine1: 'G-14, Sector 49, Sohna Road,',
      addressLine2: 'Gurugram, Haryana - 122018',
      fullAddress: 'G-14, Sector 49, Sohna Road, Gurugram, Haryana - 122018',
      hours: 'Mon - Sat: 09:00 - 18:30',
      ext: 'Ext: 101 (VRV Desk)',
    },
    {
      id: 'south-delhi',
      label: '2. South Delhi Station Hub',
      tag: 'DISPATCH DEPOT',
      addressLine1: 'A-45, Okhla Core Industrial Area, Phase II,',
      addressLine2: 'New Delhi - 110020',
      fullAddress: 'A-45, Okhla Core Industrial Area, Phase II, New Delhi - 110020',
      hours: 'Mon - Sat: 08:30 - 19:00',
      ext: 'Ext: 105 (Commercial)',
    },
    {
      id: 'noida-hub',
      label: '3. Noida Technology Hub',
      tag: 'SLA DESK',
      addressLine1: 'Plot 8, Tech Zone B, Sector 62,',
      addressLine2: 'Noida, Uttar Pradesh - 201301',
      fullAddress: 'Plot 8, Tech Zone B, Sector 62, Noida, Uttar Pradesh - 201301',
      hours: '24x7 SLA support',
      ext: 'Ext: 110 (Premium)',
    },
  ] as OfficeLocation[],
  deckOffices: {
    headOfficeLine1: 'FF-18 Signature Global, The Signum 36,',
    headOfficeLine2: 'Sector 36 Sohna Road, Dhunela, Gurugram, Haryana',
    branchOfficeLine1: 'H Block 1159, Sector 57,',
    branchOfficeLine2: 'Gurugram, Haryana - 122003',
  },

  // Tax, MSME & Quality Accreditations
  // Note: MSME Udyam conflict flagged: Hero displays UDYAM-DL-03-0145281 while Awards used UDYAM-HR-03-0982D.
  gstin: '06AVSPJ3528R1ZR',
  gstStateJurisdiction: '06 - Haryana / NCR Division',
  gstHsnCode: '998713 (HVAC Installation)',
  msmeUdyamNumber: 'UDYAM-DL-03-0145281',
  alternateMsmeUdyamNumber: 'UDYAM-HR-03-0982D',
  msmeClassification: 'Small Enterprise (Services)',
  enterpriseTier: 'Micro Enterprise (FY 2025-26)',
  msmeNicCodes: '43224 & 33129',
  isoCertification: 'ISO 9001:2015',
  establishedYear: 2018,

  // Experience & KPI Stats
  stats: {
    yearsInBusiness: 10,
    deckYearsLabel: '10+ yrs',
    completedProjects: 500,
    commercialClients: 50,
    installedTR: 10000,
    hvacProfessionals: 20,
    authorizedBrandsCount: 2,
  },

  // Authorized Brand Partnership Certificate IDs
  certificates: {
    daikin: 'AUTH/DKN/2026/0892',
    voltas: 'AUTH/VLT/2026/0471',
    credentialRegistryId: 'SCP-2026-CERT-89021',
  },
} as const;
