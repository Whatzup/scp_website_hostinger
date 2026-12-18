export type BuildingType =
  | 'Luxury Residence'
  | 'Corporate Office'
  | 'Hotel / Resort'
  | 'Hospital / Clinic'
  | 'Restaurant / Kitchen'
  | 'Data Center'
  | 'Warehouse / Factory';

export type CeilingHeight = 'standard' | 'medium' | 'high';
export type SunExposure = 'low' | 'medium' | 'high';

export const BUILDING_SQFT_PER_TR: Record<BuildingType, number> = {
  'Luxury Residence': 100,
  'Corporate Office': 100,
  'Hotel / Resort': 110,
  'Hospital / Clinic': 90,
  'Restaurant / Kitchen': 75,
  'Data Center': 55,
  'Warehouse / Factory': 150,
};

export const DEFAULT_SQFT_PER_TR = 100;

export const CEILING_HEIGHT_MULTIPLIERS: Record<CeilingHeight, number> = {
  standard: 1.0,
  medium: 1.15,
  high: 1.3,
};

export const SUN_EXPOSURE_MULTIPLIERS: Record<SunExposure, number> = {
  low: 0.95,
  medium: 1.0,
  high: 1.15,
};

export interface HvacCalculationInput {
  areaSqFt: number;
  buildingType: string;
  occupancy?: number;
  ceilingHeight?: CeilingHeight;
  sunExposure?: SunExposure;
  operatingHours?: number;
  powerCost?: number;
}

export interface HvacMetrics {
  sqFtPerTR: number;
  ceilingMultiplier: number;
  sunMultiplier: number;
  baselineOccupancy: number;
  extraPeople: number;
  baseTR: number;
  extraOccupancyTR: number;
  rawTR: number;
  recommendedTR: number;
  lowTR: number;
  highTR: number;
  nominalBTU: number;
  recommendedSystem: string;
  nonVrvLoadKw: number;
  vrvLoadKw: number;
  nonVrvAnnualKwh: number;
  vrvAnnualKwh: number;
  annualKwhSaved: number;
  annualNonVrvCost: number;
  annualVrvCost: number;
  annualSavings: number;
  powerSavingsPercent: number;
  estimatedSystemCost: number;
  downPayment: number;
  principalAmount: number;
  monthlyEmi: number;
  paybackYears: number;
  treesPlanted: number;
}

function toFiniteNonNegative(value: number | undefined, fallback = 0): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(0, value);
}

export function getSqFtPerTR(buildingType: string): number {
  if (buildingType in BUILDING_SQFT_PER_TR) {
    return BUILDING_SQFT_PER_TR[buildingType as BuildingType];
  }
  return DEFAULT_SQFT_PER_TR;
}

export function getRecommendedSystemLabel(recommendedTR: number): string {
  if (recommendedTR <= 0) return 'Enter floor area to size system';
  if (recommendedTR >= 50) return 'Central scroll-chiller plant series';
  if (recommendedTR >= 12) return 'Multi-Zone Variable Flow VRV';
  return 'Integrated hidden light ducted units';
}

export function calculateHvacMetrics(input: HvacCalculationInput): HvacMetrics {
  const safeArea = toFiniteNonNegative(input.areaSqFt, 0);
  const safeOccupancy = toFiniteNonNegative(input.occupancy, 0);
  const safeOperatingHours = toFiniteNonNegative(input.operatingHours, 12);
  const safePowerCost = toFiniteNonNegative(input.powerCost, 9);

  const sqFtPerTR = getSqFtPerTR(input.buildingType);
  const ceilingHeight: CeilingHeight =
    input.ceilingHeight && input.ceilingHeight in CEILING_HEIGHT_MULTIPLIERS
      ? input.ceilingHeight
      : 'standard';
  const sunExposure: SunExposure =
    input.sunExposure && input.sunExposure in SUN_EXPOSURE_MULTIPLIERS
      ? input.sunExposure
      : 'medium';

  const ceilingMultiplier = CEILING_HEIGHT_MULTIPLIERS[ceilingHeight];
  const sunMultiplier = SUN_EXPOSURE_MULTIPLIERS[sunExposure];

  // Standard room allowance assumes ~2 people per 100 sq ft
  const baselineOccupancy = safeArea > 0 ? Math.round((safeArea / 100) * 2) : 0;
  const extraPeople = safeArea > 0 ? Math.max(0, safeOccupancy - baselineOccupancy) : 0;

  const baseTR = safeArea > 0 ? safeArea / sqFtPerTR : 0;
  const extraOccupancyTR = extraPeople * 0.033; // ~400 BTU/hr per extra person (12,000 BTU = 1 TR)

  const rawTR = safeArea > 0 ? baseTR * ceilingMultiplier * sunMultiplier + extraOccupancyTR : 0;
  const recommendedTR = rawTR > 0 ? Math.max(0.5, Math.round(rawTR * 2) / 2) : 0;
  const lowTR = rawTR > 0 ? Math.max(0.5, Math.floor(rawTR * 0.9 * 2) / 2) : 0;
  const highTR = rawTR > 0 ? Math.ceil(rawTR * 1.1 * 2) / 2 : 0;
  const nominalBTU = recommendedTR * 12000;

  // Energy ROI: Standard 3-Star Fixed Speed (1.25 kW/TR) vs Intelligent VRV/VRF (0.76 kW/TR)
  const nonVrvLoadKw = recommendedTR * 1.25;
  const vrvLoadKw = recommendedTR * 0.76;

  const coolingDaysPerYear = 300;
  const nonVrvAnnualKwh = nonVrvLoadKw * safeOperatingHours * coolingDaysPerYear;
  const vrvAnnualKwh = vrvLoadKw * safeOperatingHours * coolingDaysPerYear;
  const annualKwhSaved = Math.max(0, nonVrvAnnualKwh - vrvAnnualKwh);

  const annualNonVrvCost = nonVrvAnnualKwh * safePowerCost;
  const annualVrvCost = vrvAnnualKwh * safePowerCost;
  const annualSavings = Math.max(0, annualNonVrvCost - annualVrvCost);

  const powerSavingsPercent =
    nonVrvAnnualKwh > 0 ? Math.round((annualKwhSaved / nonVrvAnnualKwh) * 100) : 0;

  // EMI Lease Financing Simulation (20% downpayment, 9.5% flat rate, 24 months)
  const estimatedSystemCost = recommendedTR * 80000;
  const downPayment = estimatedSystemCost * 0.2;
  const principalAmount = estimatedSystemCost - downPayment;
  const flatInterest = 0.095;
  const monthsVal = 24;
  const totalInterest = principalAmount * flatInterest * (monthsVal / 12);
  const monthlyEmi =
    principalAmount > 0 ? Math.round((principalAmount + totalInterest) / monthsVal) : 0;

  const paybackYears =
    annualSavings > 0 ? Number((estimatedSystemCost / annualSavings).toFixed(1)) : 0;

  // BEE grid factor: 0.82 kg CO2 / kWh; 1 mature broad-leaf tree absorbs ~21 kg CO2 / year
  const treesPlanted = annualKwhSaved > 0 ? Math.round((annualKwhSaved * 0.82) / 21) : 0;

  return {
    sqFtPerTR,
    ceilingMultiplier,
    sunMultiplier,
    baselineOccupancy,
    extraPeople,
    baseTR,
    extraOccupancyTR,
    rawTR,
    recommendedTR,
    lowTR,
    highTR,
    nominalBTU,
    recommendedSystem: getRecommendedSystemLabel(recommendedTR),
    nonVrvLoadKw,
    vrvLoadKw,
    nonVrvAnnualKwh,
    vrvAnnualKwh,
    annualKwhSaved,
    annualNonVrvCost,
    annualVrvCost,
    annualSavings,
    powerSavingsPercent,
    estimatedSystemCost,
    downPayment,
    principalAmount,
    monthlyEmi,
    paybackYears,
    treesPlanted,
  };
}
