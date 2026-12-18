import React, { useMemo, useState } from 'react';
import {
  BuildingType,
  CeilingHeight,
  SunExposure,
  calculateHvacMetrics,
} from '../utils/hvacCalculations';
import SectionHeader from './SectionHeader';
import CalculatorFootprintCard from './calculator/CalculatorFootprintCard';
import CalculatorOutputCard from './calculator/CalculatorOutputCard';
import CalculatorRoiCard from './calculator/CalculatorRoiCard';

export interface SurveyPrefill {
  buildingType: string;
  estimatedTR: number;
  areaSqFt: number;
}

interface CapacityCalculatorProps {
  onTriggerSurvey: (prefill?: SurveyPrefill) => void;
}

function clampNumberInput(raw: string, max: number, setter: (value: number) => void) {
  if (raw.trim() === '') {
    setter(0);
    return;
  }
  const parsed = Number(raw);
  if (Number.isFinite(parsed)) {
    setter(Math.max(0, Math.min(max, Math.round(parsed))));
  }
}

export default function CapacityCalculator({ onTriggerSurvey }: CapacityCalculatorProps) {
  const [area, setArea] = useState<number>(1000);
  const [buildingType, setBuildingType] = useState<BuildingType>('Corporate Office');
  const [occupancy, setOccupancy] = useState<number>(15);
  const [ceilingHeight, setCeilingHeight] = useState<CeilingHeight>('standard');
  const [sunExposure, setSunExposure] = useState<SunExposure>('medium');
  const [operatingHours, setOperatingHours] = useState<number>(12);
  const [powerCost, setPowerCost] = useState<number>(9);

  const metrics = useMemo(
    () =>
      calculateHvacMetrics({
        areaSqFt: area,
        buildingType,
        occupancy,
        ceilingHeight,
        sunExposure,
        operatingHours,
        powerCost,
      }),
    [area, buildingType, occupancy, ceilingHeight, sunExposure, operatingHours, powerCost]
  );

  return (
    <section className="py-20 bg-white" id="calculator-section">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="ENGINEERING METRICS"
          title="HVAC Load & Energy Savings Sandbox"
          description="Model your building footprint, ceiling height, sun exposure, and tariff metrics in real time to estimate thermal capacity requirements and EMI lease financing parameters."
          eyebrowClassName="bg-emerald-50 text-success-teal border border-teal-100"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <CalculatorFootprintCard
            area={area}
            buildingType={buildingType}
            occupancy={occupancy}
            ceilingHeight={ceilingHeight}
            sunExposure={sunExposure}
            metrics={metrics}
            onAreaChange={setArea}
            onAreaInputChange={(raw) => clampNumberInput(raw, 50000, setArea)}
            onBuildingTypeChange={setBuildingType}
            onCeilingHeightChange={setCeilingHeight}
            onSunExposureChange={setSunExposure}
            onOccupancyChange={(raw) => clampNumberInput(raw, 2000, setOccupancy)}
          />

          <CalculatorOutputCard
            metrics={metrics}
            onBookSurvey={() =>
              onTriggerSurvey({
                buildingType,
                estimatedTR: metrics.recommendedTR,
                areaSqFt: area,
              })
            }
          />

          <CalculatorRoiCard
            operatingHours={operatingHours}
            powerCost={powerCost}
            metrics={metrics}
            onOperatingHoursChange={setOperatingHours}
            onPowerCostChange={setPowerCost}
          />
        </div>
      </div>
    </section>
  );
}
