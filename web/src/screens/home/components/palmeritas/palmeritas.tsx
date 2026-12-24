import { useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { Chip, ChipVariant } from '@components/chip';
import { renderEmphasis } from '@components/emphasis';
import { Reveal } from '@components/reveal';
import { Section, SectionTone } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { VisuallyHidden } from '@components/visually-hidden';
import type { Categoria, Producto } from '@/content';
import { MEDIA_DESKTOP, MEDIA_TABLET, useMediaQuery } from '@hooks/use-media-query';
import { SectionId } from '@screens/components/section-nav';
import { ProductCard, ProductCardVariant } from '@screens/home/components/product-card';
import { formatPrice } from '@screens/home/components/product-price';
import { ShowMore } from '@screens/home/components/show-more';
import { useShowMore } from '@screens/home/hooks/use-show-more';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './palmeritas.module.css';
import { ALL_FAMILIES, PALMERITAS_LIST_ID, PALMERITAS_MESSAGES, PALMERITAS_TITLE_ID } from './palmeritas.const';
import { filterByFamily, getCommonPrice, getFamilyFilters, getFamilyName, getItemStyle, getVisibleLimit } from './palmeritas.helper';

export interface PalmeritasProps {
  category: Categoria;
  onOpenProduct: (product: Producto) => void;
}

export const Palmeritas = ({ category, onOpenProduct }: PalmeritasProps) => {
  const intl = useIntl();
  const { formatMessage, formatList } = intl;
  const desktop = useMediaQuery(MEDIA_DESKTOP);
  const tablet = useMediaQuery(MEDIA_TABLET);
  const anchorRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [family, setFamily] = useState(ALL_FAMILIES);
  const [filtered, setFiltered] = useState(false);
  const limit = getVisibleLimit(desktop, tablet);
  const { expanded, toggle, collapse } = useShowMore({ listRef, anchorRef, limit });

  const total = category.productos.length;
  const showingAll = family === ALL_FAMILIES;
  const products = filterByFamily(category.productos, family);
  const visible = showingAll && !expanded ? products.slice(0, limit) : products;
  const price = getCommonPrice(category.productos);
  const leadPrice =
    price &&
    formatMessage(
      { id: price.exceptions.length > 0 ? PALMERITAS_MESSAGES.leadPriceExcept : PALMERITAS_MESSAGES.leadPrice },
      {
        price: formatPrice(price.precio, intl),
        unit: price.unidad,
        exceptions: formatList(
          price.exceptions.map(({ nombre, precio }) =>
            formatMessage({ id: PALMERITAS_MESSAGES.priceException }, { name: nombre, price: formatPrice(precio, intl) }),
          ),
        ),
      },
    );
  // Solo se prometen ingredientes y alérgenos cuando ya están en web.json.
  const hasDetails = category.productos.some(({ ingredientes, alergenos }) => ingredientes !== null && alergenos !== null);

  const selectFamily = (id: string) => {
    setFamily(id);
    setFiltered(true);
    collapse();
  };

  return (
    <Section id={SectionId.PALMERITAS} skip={<SectionSkip id={SectionId.PALMERITAS} />} labelledBy={PALMERITAS_TITLE_ID} tone={SectionTone.DEEP} className={styles.palmeritas}>
      <div ref={anchorRef} className={styles.anchor}>
        <Reveal className={styles.intro}>
          <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} tone={TypographyTone.INHERIT} id={PALMERITAS_TITLE_ID} className={styles.title}>
            {formatMessage({ id: PALMERITAS_MESSAGES.title }, { count: total, em: renderEmphasis })}
          </Text>
          <Text variant={TypographyVariant.LEAD} tone={TypographyTone.INVERSE_SOFT}>
            {formatMessage({ id: PALMERITAS_MESSAGES.lead }, { count: total })}{' '}
            {leadPrice && `${leadPrice} `}
            {formatMessage({ id: hasDetails ? PALMERITAS_MESSAGES.leadDetail : PALMERITAS_MESSAGES.leadPhoto })}
          </Text>
        </Reveal>
      </div>
      {category.familias && (
        <Reveal delay={60}>
          <div role="group" aria-label={formatMessage({ id: PALMERITAS_MESSAGES.filters })} className={styles.filters}>
            {getFamilyFilters(category, formatMessage({ id: PALMERITAS_MESSAGES.all })).map(({ id, name, count }) => (
              <Chip key={id} label={name} count={count} variant={ChipVariant.FILTER_INVERSE} selected={id === family} onClick={() => selectFamily(id)} />
            ))}
          </div>
        </Reveal>
      )}
      <VisuallyHidden>
        <span aria-live="polite">{filtered && formatMessage({ id: PALMERITAS_MESSAGES.shown }, { count: products.length })}</span>
      </VisuallyHidden>
      <ul key={family} ref={listRef} id={PALMERITAS_LIST_ID} className={[styles.list, filtered && styles.entering].filter(Boolean).join(' ')}>
        {visible.map((product, index) => {
          const big = showingAll && tablet && index === 0;
          return (
            <li key={product.id} className={big ? styles.big : undefined} style={getItemStyle(index)}>
              <ProductCard
                product={product}
                variant={big ? ProductCardVariant.DARK_BIG : ProductCardVariant.DARK}
                detail={product.descripcion ?? getFamilyName(category, product)}
                onOpen={onOpenProduct}
              />
            </li>
          );
        })}
      </ul>
      {showingAll && products.length > limit && (
        <ShowMore
          inverse
          expanded={expanded}
          controls={PALMERITAS_LIST_ID}
          label={formatMessage({ id: PALMERITAS_MESSAGES.showAll }, { count: total })}
          onToggle={toggle}
          className={styles.more}
        />
      )}
      {category.productos.some(({ precio }) => precio !== null) && (
        <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.INVERSE_MUTED} className={styles.note}>
          {formatMessage({ id: PALMERITAS_MESSAGES.priceNote })}
        </Text>
      )}
    </Section>
  );
};
