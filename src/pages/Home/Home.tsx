import { useMemo, useState } from 'react';
import { CalculatorForm } from '../../components/CalculatorForm/CalculatorForm';
import { ResultCard } from '../../components/ResultCard/ResultCard';
import { SaveBudgetModal } from '../../components/SaveBudgetModal/SaveBudgetModal';
import { generateBudgetPdf } from '../../services/pdfService';
import type { PricingInput } from '../../types/pricing';
import { calculatePricing } from '../../utils/priceCalculator';
import styles from './Home.module.scss';

const initialPricingInput: PricingInput = {
  pieceName: '',
  threadCost: 0,
  packageCost: 0,
  productionHours: 0,
  hourlyRate: 20,
  profitMargin: 30,
};

export function Home() {
  const [pricingInput, setPricingInput] = useState<PricingInput>(initialPricingInput);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pricingResult = useMemo(() => calculatePricing(pricingInput), [pricingInput]);

  function handleReset() {
    setPricingInput(initialPricingInput);
  }

  function handleSavePdf() {
    generateBudgetPdf(pricingInput, pricingResult);
    setIsModalOpen(false);
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <span className={styles.tag}>FioCerto</span>
          <h1>Calculadora de Crochê</h1>
          <p>Precifique suas peças com carinho, profissionalismo e segurança.</p>
        </header>

        <div className={styles.layout}>
          <CalculatorForm value={pricingInput} onChange={setPricingInput} />
          <ResultCard result={pricingResult} onAskToSave={() => setIsModalOpen(true)} onReset={handleReset} />
        </div>

        <p className={styles.footerNote}>Feito para artesãs que querem valorizar cada ponto da própria arte.</p>
      </div>

      <SaveBudgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onConfirm={handleSavePdf} />
    </main>
  );
}
