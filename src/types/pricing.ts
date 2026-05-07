export type PricingInput = {
  pieceName: string;
  threadCost: number;
  packageCost: number;
  productionHours: number;
  hourlyRate: number;
  profitMargin: number;
};

export type PriceStatus = 'baixo' | 'justo' | 'premium';

export type PricingResult = {
  laborCost: number;
  totalCost: number;
  profit: number;
  finalPrice: number;
  status: PriceStatus;
  message: string;
};
