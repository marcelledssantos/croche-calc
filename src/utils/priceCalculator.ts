import type {
  PricingInput,
  PricingResult,
} from '../types/pricing';

function normalizeNumber(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function roundCurrency(value: number): number {
  return Number(value.toFixed(2));
}

export function calculatePricing(
  input: PricingInput,
): PricingResult {
  const threadCost = normalizeNumber(input.threadCost);
  const packageCost = normalizeNumber(input.packageCost);
  const productionHours = normalizeNumber(input.productionHours);
  const hourlyRate = normalizeNumber(input.hourlyRate);
  const profitMargin = normalizeNumber(input.profitMargin);

  const laborCost = roundCurrency(productionHours * hourlyRate);

  const totalCost = roundCurrency(
    threadCost + packageCost + laborCost,
  );

  const minimumPrice = totalCost;

  const profit = roundCurrency(
    totalCost * (profitMargin / 100),
  );

  const finalPrice = roundCurrency(totalCost + profit);

  return {
    laborCost,
    totalCost,
    minimumPrice,
    profit,
    finalPrice,
  };
}