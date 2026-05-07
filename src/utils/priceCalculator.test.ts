import { describe, expect, it } from 'vitest';
import { calculatePricing, getPriceStatus } from './priceCalculator';

const baseInput = {
  pieceName: 'Bolsa de crochê',
  threadCost: 10,
  packageCost: 5,
  productionHours: 4,
  hourlyRate: 20,
  profitMargin: 30,
};

describe('calculatePricing', () => {
  it('calcula mão de obra, custo total, lucro e preço final', () => {
    const result = calculatePricing(baseInput);

    expect(result.laborCost).toBe(80);
    expect(result.totalCost).toBe(95);
    expect(result.profit).toBe(28.5);
    expect(result.finalPrice).toBe(123.5);
  });

  it('normaliza valores negativos para zero', () => {
    const result = calculatePricing({ ...baseInput, threadCost: -10, productionHours: -2 });

    expect(result.laborCost).toBe(0);
    expect(result.totalCost).toBe(5);
  });
});

describe('getPriceStatus', () => {
  it('retorna baixo para margem menor que 25', () => {
    expect(getPriceStatus(10)).toBe('baixo');
  });

  it('retorna justo para margem entre 25 e 79', () => {
    expect(getPriceStatus(30)).toBe('justo');
  });

  it('retorna premium para margem a partir de 80', () => {
    expect(getPriceStatus(80)).toBe('premium');
  });
});
