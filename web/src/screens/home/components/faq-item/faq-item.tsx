import type { ReactNode } from 'react';
import { Icon, IconName, IconSize } from '@components/icon';
import { Text } from '@components/text';
import { useAnimatedDetails } from '@screens/home/hooks/use-animated-details';
import styles from './faq-item.module.css';

export interface FaqItemProps {
  question: ReactNode;
  children: ReactNode;
}

// Pregunta desplegable. <details> ya trae el teclado y el estado abierto o cerrado; la animación va encima.
export const FaqItem = ({ question, children }: FaqItemProps) => {
  const { detailsRef, contentRef, expanded, onSummaryClick, onToggle } = useAnimatedDetails();

  return (
    <details ref={detailsRef} onToggle={onToggle} className={styles.faqItem}>
      <summary onClick={onSummaryClick} className={styles.question}>
        {question}
        <span aria-hidden="true" className={[styles.plus, expanded && styles.plusOpen].filter(Boolean).join(' ')}>
          <Icon name={IconName.PLUS} size={IconSize.S} />
        </span>
      </summary>
      <div ref={contentRef} className={styles.content}>
        <Text className={styles.answer}>{children}</Text>
      </div>
    </details>
  );
};
