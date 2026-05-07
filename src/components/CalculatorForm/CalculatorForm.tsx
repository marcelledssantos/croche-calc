import { SpoolIcon } from 'lucide-react';
import type { PricingInput } from '../../types/pricing';
import styles from './CalculatorForm.module.scss';

type CalculatorFormProps = {
  value: PricingInput;
  onChange: (value: PricingInput) => void;
};

type NumericField = Exclude<keyof PricingInput, 'pieceName'>;

export function CalculatorForm({ value, onChange }: CalculatorFormProps) {
  function updateText(field: 'pieceName', fieldValue: string) {
    onChange({ ...value, [field]: fieldValue });
  }

  function updateNumber(field: NumericField, fieldValue: string) {
    onChange({ ...value, [field]: Number(fieldValue) });
  }

  return (
    <section className={styles.card} aria-labelledby="costs-title">
      <div className={styles.header}>
        <span aria-hidden="true"><SpoolIcon size={23} /></span>
        <h2 id="costs-title">Custos da Peça</h2>
      </div>

      <div className={styles.grid}>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="pieceName">Nome da peça</label>
          <input
            id="pieceName"
            value={value.pieceName}
            onChange={(event) => updateText('pieceName', event.target.value)}
            placeholder="Ex: Bolsa margarida"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="threadCost">Custo com Fio (R$)</label>
          <input id="threadCost" type="text" inputMode="decimal" min="0" value={value.threadCost} onChange={(event) => updateNumber('threadCost', event.target.value)} />
        </div>

        <div className={styles.field}>
          <label htmlFor="packageCost">Custo com Embalagem (R$)</label>
          <input id="packageCost" type="text" inputMode="decimal" min="0" value={value.packageCost} onChange={(event) => updateNumber('packageCost', event.target.value)} />
        </div>

        <div className={styles.field}>
          <label htmlFor="productionHours">Horas de Produção</label>
          <input id="productionHours" type="text" inputMode="decimal" min="0" value={value.productionHours} onChange={(event) => updateNumber('productionHours', event.target.value)} />
        </div>

        <div className={styles.field}>
          <label htmlFor="hourlyRate">Valor da Hora (R$)</label>
          <input id="hourlyRate" type="text" inputMode="decimal" min="0" value={value.hourlyRate} onChange={(event) => updateNumber('hourlyRate', event.target.value)} />
        </div>

        <div className={styles.sliderBox}>
          <div className={styles.sliderTop}>
            <label htmlFor="profitMargin">Margem de Lucro</label>
            <strong className={styles.badge}>{value.profitMargin}%</strong>
          </div>
          <input className={styles.slider} id="profitMargin" type="range" min="0" max="200" value={value.profitMargin} onChange={(event) => updateNumber('profitMargin', event.target.value)} />
          <div className={styles.scale}><span>0%</span><span>200%</span></div>
        </div>
      </div>
    </section>
  );
}
