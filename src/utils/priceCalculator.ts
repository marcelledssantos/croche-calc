import type { PriceStatus, PricingInput, PricingResult } from '../types/pricing';

const MIN_FAIR_MARGIN = 25;
const PREMIUM_MARGIN = 80;

function normalizeNumber(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function getPriceStatus(profitMargin: number): PriceStatus {
  if (profitMargin < MIN_FAIR_MARGIN) return 'baixo';
  if (profitMargin >= PREMIUM_MARGIN) return 'premium';
  return 'justo';
}

export function getPriceMessage(status: PriceStatus): string {
  const messages = {
    baixo: 'A margem está baixa. Verifique se o valor cobre seu tempo, material e esforço.',
    justo: 'Margem aceitável para o mercado, com boa valorização da sua mão de obra.',
    premium: 'Preço premium. Ideal para peças autorais, complexas ou com acabamento diferenciado.',
  } satisfies Record<PriceStatus, string>;

  return messages[status];
}

export function calculatePricing(input: PricingInput): PricingResult {
  const threadCost = normalizeNumber(input.threadCost);
  const packageCost = normalizeNumber(input.packageCost);
  const productionHours = normalizeNumber(input.productionHours);
  const hourlyRate = normalizeNumber(input.hourlyRate);
  const profitMargin = normalizeNumber(input.profitMargin);

  const laborCost = productionHours * hourlyRate;
  const totalCost = threadCost + packageCost + laborCost;
  const profit = totalCost * (profitMargin / 100);
  const finalPrice = totalCost + profit;
  const status = getPriceStatus(profitMargin);

  return {
    laborCost,
    totalCost,
    profit,
    finalPrice,
    status,
    message: getPriceMessage(status),
  };
}
