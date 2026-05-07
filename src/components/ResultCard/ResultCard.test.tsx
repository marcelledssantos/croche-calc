import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ResultCard } from './ResultCard';

const result = {
  laborCost: 80,
  totalCost: 95,
  minimumPrice: 95,
  profit: 28.5,
  finalPrice: 123.5,
};

describe('ResultCard', () => {
  it('displays pricing results correctly', () => {
    render(
      <ResultCard
        result={result}
        onAskToSave={vi.fn()}
        onReset={vi.fn()}
      />,
    );

    expect(
      screen.getByText('PREÇO IDEAL DE VENDA'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('R$ 123,50'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('PREÇO MÍNIMO'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('LUCRO LÍQUIDO'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('SUA MÃO DE OBRA'),
    ).toBeInTheDocument();
  });
});