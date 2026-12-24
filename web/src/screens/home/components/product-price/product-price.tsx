import { useIntl } from 'react-intl';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import type { Producto } from '@/content';
import styles from './product-price.module.css';
import { getPriceLines } from './product-price.helper';

export interface ProductPriceProps {
  product: Pick<Producto, 'precio' | 'unidad'>;
}

export const ProductPrice = ({ product }: ProductPriceProps) => {
  const intl = useIntl();
  const { amount, note } = getPriceLines(product, intl);

  return (
    <Text variant={TypographyVariant.BODY_S} tabular className={styles.productPrice}>
      <Text kind={TypographyKinds.STRONG} weight={TypographyWeight.SEMIBOLD} className={styles.amount}>
        {amount}
      </Text>{' '}
      <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY}>
        {note}
      </Text>
    </Text>
  );
};
