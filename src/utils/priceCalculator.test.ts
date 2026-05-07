import { describe, expect, it } from 'vitest';

import { calculatePricing } from './priceCalculator';

describe('calculatePricing', () => {
  it('should calculate correctly with normal values', () => {
    const result = calculatePricing({
      pieceName: 'Bolsa',
      threadCost: 20,
      packageCost: 5,
      productionHours: 4,
      hourlyRate: 15,
      profitMargin: 30,
    });

    expect(result.laborCost).toBe(60);
    expect(result.totalCost).toBe(85);
    expect(result.minimumPrice).toBe(85);
    expect(result.profit).toBe(25.5);
    expect(result.finalPrice).toBe(110.5);
  });

  it('should return zero when all values are zero', () => {
    const result = calculatePricing({
      pieceName: '',
      threadCost: 0,
      packageCost: 0,
      productionHours: 0,
      hourlyRate: 0,
      profitMargin: 0,
    });

    expect(result.laborCost).toBe(0);
    expect(result.totalCost).toBe(0);
    expect(result.minimumPrice).toBe(0);
    expect(result.profit).toBe(0);
    expect(result.finalPrice).toBe(0);
  });

  it('should ignore negative values', () => {
    const result = calculatePricing({
      pieceName: '',
      threadCost: -10,
      packageCost: -5,
      productionHours: -2,
      hourlyRate: -15,
      profitMargin: -30,
    });

    expect(result.laborCost).toBe(0);
    expect(result.totalCost).toBe(0);
    expect(result.minimumPrice).toBe(0);
    expect(result.profit).toBe(0);
    expect(result.finalPrice).toBe(0);
  });

  it('should support 200% profit margin', () => {
    const result = calculatePricing({
      pieceName: '',
      threadCost: 50,
      packageCost: 10,
      productionHours: 2,
      hourlyRate: 20,
      profitMargin: 200,
    });

    expect(result.laborCost).toBe(40);
    expect(result.totalCost).toBe(100);
    expect(result.minimumPrice).toBe(100);
    expect(result.profit).toBe(200);
    expect(result.finalPrice).toBe(300);
  });

  it('should round decimal values correctly', () => {
    const result = calculatePricing({
      pieceName: '',
      threadCost: 10.333,
      packageCost: 5.111,
      productionHours: 1.555,
      hourlyRate: 10.777,
      profitMargin: 33.333,
    });

    expect(result.laborCost).toBeCloseTo(16.76, 2);

    expect(result.totalCost).toBeCloseTo(32.2, 2);

    expect(result.profit).toBeCloseTo(10.73, 2);

    expect(result.finalPrice).toBeCloseTo(42.93, 2);
  });

  it('should prevent NaN values', () => {
    const result = calculatePricing({
      pieceName: '',
      threadCost: NaN,
      packageCost: NaN,
      productionHours: NaN,
      hourlyRate: NaN,
      profitMargin: NaN,
    });

    expect(result.laborCost).toBe(0);
    expect(result.totalCost).toBe(0);
    expect(result.minimumPrice).toBe(0);
    expect(result.profit).toBe(0);
    expect(result.finalPrice).toBe(0);
  });

  it('should prevent Infinity values', () => {
    const result = calculatePricing({
      pieceName: '',
      threadCost: Infinity,
      packageCost: Infinity,
      productionHours: Infinity,
      hourlyRate: Infinity,
      profitMargin: Infinity,
    });

    expect(result.laborCost).toBe(0);
    expect(result.totalCost).toBe(0);
    expect(result.minimumPrice).toBe(0);
    expect(result.profit).toBe(0);
    expect(result.finalPrice).toBe(0);
  });
});