import { useRef, useState, type KeyboardEvent } from 'react';
import { useIntl } from 'react-intl';
import { Chip, ChipVariant } from '@components/chip';
import { Icon, IconName, IconSize } from '@components/icon';
import { Reveal } from '@components/reveal';
import { Section } from '@components/section';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT, type Categoria, type Producto } from '@/content';
import { MEDIA_DESKTOP, MEDIA_TABLET, useMediaQuery } from '@hooks/use-media-query';
import { SectionId } from '@screens/components/section-nav';
import { CatalogEmpty } from '@screens/home/components/catalog-empty';
import { CatalogSearch, NoResults } from '@screens/home/components/catalog-search';
import { ProductCard, ProductCardVariant } from '@screens/home/components/product-card';
import { ShowMore } from '@screens/home/components/show-more';
import { useShowMore } from '@screens/home/hooks/use-show-more';
import { SectionSkip } from '@screens/home/components/section-skip';
import styles from './bread.module.css';
import { BREAD_LIST_ID, BREAD_MESSAGES, BREAD_PANEL_ID, BREAD_TITLE_ID } from './bread.const';
import { getCategoryProducts, getNextTabIndex, getTabId, getVisibleLimit, hasPendingDetails, searchProducts } from './bread.helper';

export interface BreadProps {
  categories: Categoria[];
  onOpenProduct: (product: Producto) => void;
}

// «Nuestro pan»: el catálogo por pestañas, salvo las palmeritas (que tienen su sección), y un buscador para todo.
export const Bread = ({ categories, onOpenProduct }: BreadProps) => {
  const { formatMessage } = useIntl();
  const desktop = useMediaQuery(MEDIA_DESKTOP);
  const tablet = useMediaQuery(MEDIA_TABLET);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectedId, setSelectedId] = useState(categories[0]?.id);
  const [query, setQuery] = useState('');
  const limit = getVisibleLimit(desktop, tablet);
  const { expanded, toggle, collapse } = useShowMore({ listRef, anchorRef: toolbarRef, limit });

  const empty = categories.length === 0;
  const selected = categories.find(({ id }) => id === selectedId) ?? categories[0];
  const text = query.trim();
  const searching = text.length > 0;
  const found = searching ? searchProducts(CONTENT.catalogo, text) : selected ? getCategoryProducts(selected) : [];
  const visible = searching || expanded ? found : found.slice(0, limit);

  const selectTab = (id: string) => {
    setSelectedId(id);
    setQuery('');
    collapse();
  };

  const handleTabKeyDown = (index: number) => (event: KeyboardEvent) => {
    const next = getNextTabIndex(event.key, index, categories.length);
    if (next === null) return;
    event.preventDefault();
    selectTab(categories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id={SectionId.BREAD} skip={<SectionSkip id={SectionId.BREAD} />} labelledBy={BREAD_TITLE_ID}>
      <Reveal className={styles.intro}>
        <Text kind={TypographyKinds.H2} variant={TypographyVariant.DISPLAY} id={BREAD_TITLE_ID}>
          {formatMessage({ id: BREAD_MESSAGES.title })}
        </Text>
        <Text variant={TypographyVariant.LEAD}>{formatMessage({ id: empty ? BREAD_MESSAGES.introEmpty : BREAD_MESSAGES.intro })}</Text>
      </Reveal>
      {empty || !selected ? (
        <Reveal delay={80}>
          <CatalogEmpty />
        </Reveal>
      ) : (
        <>
          <div ref={toolbarRef} className={styles.anchor}>
            <Reveal delay={60} className={styles.toolbar}>
              <div role="tablist" aria-label={formatMessage({ id: BREAD_MESSAGES.categories })} className={styles.tabs}>
                {categories.map(({ id, nombre, productos }, index) => (
                  <Chip
                    key={id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    id={getTabId(id)}
                    label={nombre}
                    count={productos.length}
                    variant={ChipVariant.TAB}
                    selected={!searching && id === selected.id}
                    // Mientras se busca no hay pestaña elegida, pero con el tabulador se sigue llegando a la última usada.
                    tabbable={id === selected.id}
                    controls={BREAD_PANEL_ID}
                    onClick={() => selectTab(id)}
                    onKeyDown={handleTabKeyDown(index)}
                  />
                ))}
              </div>
              <CatalogSearch value={query} onChange={setQuery} controls={BREAD_PANEL_ID} />
            </Reveal>
          </div>
          <div
            id={BREAD_PANEL_ID}
            role="tabpanel"
            {...(searching ? { 'aria-label': formatMessage({ id: BREAD_MESSAGES.resultsLabel }) } : { 'aria-labelledby': getTabId(selected.id) })}
            className={styles.panel}
          >
            <div aria-live="polite">
              {searching && !found.length ? (
                <NoResults query={text} />
              ) : (
                <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY} className={styles.count}>
                  {searching
                    ? formatMessage({ id: BREAD_MESSAGES.results }, { count: found.length, query: text })
                    : formatMessage({ id: BREAD_MESSAGES.count }, { count: found.length })}
                </Text>
              )}
            </div>
            <ul ref={listRef} id={BREAD_LIST_ID} className={styles.list}>
              {visible.map(({ product, category }, index) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    variant={ProductCardVariant.LIGHT}
                    index={index}
                    name={searching ? product.nombreCompleto : product.nombre}
                    detail={searching ? category.nombre : undefined}
                    onOpen={onOpenProduct}
                  />
                </li>
              ))}
            </ul>
            {!searching && found.length > limit && (
              <ShowMore
                expanded={expanded}
                controls={BREAD_LIST_ID}
                label={formatMessage({ id: BREAD_MESSAGES.showAll }, { count: found.length })}
                onToggle={toggle}
                className={styles.more}
              />
            )}
          </div>
          {hasPendingDetails(selected.productos) && (
            <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY} className={styles.pending}>
              <Icon name={IconName.INFO} size={IconSize.S} />
              {formatMessage({ id: BREAD_MESSAGES.pending })}
            </Text>
          )}
        </>
      )}
    </Section>
  );
};
