// Length conversion utilities
export interface LengthResult {
  value: number;
  unit: string;
  conversions: Array<{ unit: string; value: number; label: string }>;
}

export interface WeightResult {
  value: number;
  unit: string;
  conversions: Array<{ unit: string; value: number; label: string }>;
}

export interface CurrencyResult {
  value: number;
  fromCurrency: string;
  toCurrency: string;
  convertedValue: number;
  rate: number;
}

// Length conversion factors (all to meters)
const lengthFactors = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  inch: 0.0254,
  ft: 0.3048,
  yard: 0.9144,
  mile: 1609.344,
};

// Weight conversion factors (all to grams)
const weightFactors = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  ton: 1000000,
  oz: 28.3495,
  lb: 453.592,
  stone: 6350.29,
};

// Sample exchange rates (in a real app, this would come from an API)
const exchangeRates: Record<string, number> = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  INR: 83.12,
  JPY: 110.25,
  CAD: 1.25,
  AUD: 1.35,
  CHF: 0.92,
  CNY: 6.45,
};

export function convertLength(value: number, fromUnit: keyof typeof lengthFactors): LengthResult {
  const valueInMeters = value * lengthFactors[fromUnit];
  
  const conversions = Object.entries(lengthFactors).map(([unit, factor]) => ({
    unit,
    value: parseFloat((valueInMeters / factor).toFixed(6)),
    label: getLengthLabel(unit),
  }));

  return {
    value,
    unit: fromUnit,
    conversions,
  };
}

export function convertWeight(value: number, fromUnit: keyof typeof weightFactors): WeightResult {
  const valueInGrams = value * weightFactors[fromUnit];
  
  const conversions = Object.entries(weightFactors).map(([unit, factor]) => ({
    unit,
    value: parseFloat((valueInGrams / factor).toFixed(6)),
    label: getWeightLabel(unit),
  }));

  return {
    value,
    unit: fromUnit,
    conversions,
  };
}

export function convertCurrency(
  value: number,
  fromCurrency: keyof typeof exchangeRates,
  toCurrency: keyof typeof exchangeRates
): CurrencyResult {
  const fromRate = exchangeRates[fromCurrency];
  const toRate = exchangeRates[toCurrency];
  const rate = toRate / fromRate;
  const convertedValue = value * rate;

  return {
    value,
    fromCurrency,
    toCurrency,
    convertedValue: parseFloat(convertedValue.toFixed(2)),
    rate: parseFloat(rate.toFixed(4)),
  };
}

function getLengthLabel(unit: string): string {
  const labels: Record<string, string> = {
    mm: 'Millimeter',
    cm: 'Centimeter',
    m: 'Meter',
    km: 'Kilometer',
    inch: 'Inch',
    ft: 'Foot',
    yard: 'Yard',
    mile: 'Mile',
  };
  return labels[unit] || unit;
}

function getWeightLabel(unit: string): string {
  const labels: Record<string, string> = {
    mg: 'Milligram',
    g: 'Gram',
    kg: 'Kilogram',
    ton: 'Metric Ton',
    oz: 'Ounce',
    lb: 'Pound',
    stone: 'Stone',
  };
  return labels[unit] || unit;
}

export function formatConversionValue(value: number): string {
  if (value === 0) return '0';
  if (value < 0.001) return value.toExponential(2);
  if (value < 1) return value.toFixed(6).replace(/\.?0+$/, '');
  if (value < 1000) return value.toFixed(3).replace(/\.?0+$/, '');
  if (value < 1000000) return (value / 1000).toFixed(2).replace(/\.?0+$/, '') + 'K';
  return (value / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M';
}