import { FileDown } from 'lucide-react';
import styles from './SaveBudgetModal.module.scss';

type SaveBudgetModalProps = {
  isOpen: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export function SaveBudgetModal({ isOpen, onConfirm, onClose }: SaveBudgetModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-labelledby="save-title">
      <div className={styles.modal}>
        <div className={styles.icon} aria-hidden="true">
          <FileDown size={28} />
        </div>
        <h2 id="save-title">Deseja salvar este orçamento?</h2>
        <p>Vou gerar um PDF bonito com os custos, sua mão de obra, lucro líquido e preço final da peça.</p>
        <div className={styles.actions}>
          <button className={styles.secondary} type="button" onClick={onClose}>Agora não</button>
          <button className={styles.primary} type="button" onClick={onConfirm}>Salvar PDF</button>
        </div>
      </div>
    </div>
  );
}
