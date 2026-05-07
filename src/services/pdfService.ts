import jsPDF from 'jspdf';
import type {
  PricingInput,
  PricingResult,
} from '../types/pricing';

import { formatCurrency } from '../utils/formatCurrency';

export function generateBudgetPdf(
  input: PricingInput,
  result: PricingResult,
): void {
  const pdf = new jsPDF();

  const title =
    input.pieceName.trim() ||
    'Peça de crochê';

  pdf.setFillColor(255, 247, 239);

  pdf.rect(0, 0, 210, 297, 'F');

  pdf.setTextColor(70, 48, 35);

  pdf.setFontSize(22);

  pdf.text(
    'Orçamento de Crochê',
    20,
    24,
  );

  pdf.setFontSize(13);

  pdf.text(
    `Peça: ${title}`,
    20,
    38,
  );

  pdf.setDrawColor(212, 132, 79);

  pdf.line(20, 46, 190, 46);

  pdf.setFontSize(12);

  pdf.text(
    `Custo com fio: ${formatCurrency(
      input.threadCost,
    )}`,
    20,
    62,
  );

  pdf.text(
    `Custo com embalagem: ${formatCurrency(
      input.packageCost,
    )}`,
    20,
    74,
  );

  pdf.text(
    `Horas de produção: ${input.productionHours}`,
    20,
    86,
  );

  pdf.text(
    `Valor da hora: ${formatCurrency(
      input.hourlyRate,
    )}`,
    20,
    98,
  );

  pdf.text(
    `Margem de lucro: ${input.profitMargin}%`,
    20,
    110,
  );

  pdf.setFillColor(255, 228, 218);

  pdf.roundedRect(
    20,
    128,
    170,
    38,
    4,
    4,
    'F',
  );

  pdf.setTextColor(179, 77, 55);

  pdf.setFontSize(12);

  pdf.text(
    'PREÇO IDEAL DE VENDA',
    28,
    142,
  );

  pdf.setFontSize(26);

  pdf.text(
    formatCurrency(result.finalPrice),
    28,
    158,
  );

  pdf.setTextColor(214, 119, 6);

  pdf.setFontSize(14);

  pdf.text(
    `Preço mínimo: ${formatCurrency(
      result.minimumPrice,
    )}`,
    20,
    184,
  );

  pdf.setTextColor(43, 125, 86);

  pdf.text(
    `Lucro líquido: ${formatCurrency(
      result.profit,
    )}`,
    20,
    198,
  );

  pdf.setTextColor(53, 92, 171);

  pdf.text(
    `Sua mão de obra: ${formatCurrency(
      result.laborCost,
    )}`,
    20,
    212,
  );

  pdf.save(
    `orcamento-${title
      .toLowerCase()
      .replaceAll(' ', '-')}.pdf`,
  );
}