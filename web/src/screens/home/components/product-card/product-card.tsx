import { useIntl } from 'react-intl';
import { Icon, IconName, IconSize } from '@components/icon';
import { Photo, preloadPhoto } from '@components/photo';
import { Tag } from '@components/tag';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { VisuallyHidden } from '@components/visually-hidden';
import { resolvePhoto, type Producto } from '@/content';
import { ProductPrice } from '@screens/home/components/product-price';
import { PRODUCT_SHEET_PHOTO_SIZES } from '@screens/home/components/product-sheet/product-sheet.const';
import styles from './product-card.module.css';
import { PRODUCT_CARD_MESSAGES, PRODUCT_CARD_PHOTO_SIZES } from './product-card.const';
import { getTagTone } from './product-card.helper';

export interface ProductCardProps {
  product: Producto;
  onOpen: (product: Producto) => void;
}

export const ProductCard = ({ product, onOpen }: ProductCardProps) => {
  const { formatMessage } = useIntl();

  const photo = resolvePhoto(product.foto);
  // Al pasar el ratón, enfocar o tocar la tarjeta, la foto de la ficha ya va de camino.
  const preloadSheetPhoto = () => preloadPhoto(resolvePhoto(product.fotoFicha), PRODUCT_SHEET_PHOTO_SIZES);

  return (
    <button
      type="button"
      className={styles.productCard}
      onClick={() => onOpen(product)}
      onPointerEnter={preloadSheetPhoto}
      onPointerDown={preloadSheetPhoto}
      onFocus={preloadSheetPhoto}
    >
      <Photo
        src={photo?.src ?? null}
        sources={photo?.sources}
        preview={photo?.preview}
        sizes={PRODUCT_CARD_PHOTO_SIZES}
        alt=""
        className={styles.photo}
      >
        {product.etiqueta && <Tag label={product.etiqueta} tone={getTagTone(product.etiqueta)} className={styles.tag} />}
        <span aria-hidden="true" className={styles.reveal}>
          <Icon name={IconName.ARROW_UP_RIGHT} size={IconSize.S} />
        </span>
      </Photo>
      <span className={styles.body}>
        <span className={styles.heading}>
          <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.TITLE_XS} className={styles.name}>
            {product.nombre}
          </Text>
          <ProductPrice product={product} />
        </span>
        <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} tone={TypographyTone.SECONDARY} className={styles.description}>
          {product.descripcion}
        </Text>
      </span>
      {/* El nombre accesible es el texto visible de la tarjeta (WCAG 2.5.3) más esta pista. */}
      <VisuallyHidden>{formatMessage({ id: PRODUCT_CARD_MESSAGES.detail })}</VisuallyHidden>
    </button>
  );
};
