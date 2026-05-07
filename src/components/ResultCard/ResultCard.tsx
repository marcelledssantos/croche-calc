import type { PricingResult } from '../../types/pricing';
import { formatCurrency } from '../../utils/formatCurrency';
import styles from './ResultCard.module.scss';

type ResultCardProps = {
  result: PricingResult;
  onAskToSave: () => void;
  onReset: () => void;
};

const statusTitles = {
  baixo: 'Preço Baixo',
  justo: 'Preço Justo',
  premium: 'Preço Premium',
};

export function ResultCard({ result, onAskToSave, onReset }: ResultCardProps) {
  return (
    <section className={styles.results} aria-label="Resultado da precificação">
      <div className={styles.mainCard}>
        <span>PREÇO IDEAL DE VENDA</span>
        <strong>{formatCurrency(result.finalPrice)}</strong>
      </div>

      <div className={styles.miniGrid}>
        <div className={`${styles.miniCard} ${styles.green}`}>
          <span>LUCRO LÍQUIDO</span>
          <strong>{formatCurrency(result.profit)}</strong>
        </div>

        <div className={`${styles.miniCard} ${styles.blue}`}>
          <span>SUA MÃO DE OBRA</span>
          <strong>{formatCurrency(result.laborCost)}</strong>
        </div>
      </div>

      <div className={styles.analysis}>
        <h3>{statusTitles[result.status]}</h3>
        <p>{result.message}</p>
      </div>

      <div className={styles.actions}>
        <button className={styles.button} type="button" onClick={onAskToSave}>Gerar PDF</button>
        <button className={styles.ghost} type="button" onClick={onReset}>Limpar cálculo</button>
      </div>
    </section>
  );
}
